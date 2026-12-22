import { createSessionToken, readJsonBody, sessionCookie, verifyPassword, checkLoginRateLimit, generateCsrfToken, csrfCookie } from "./_lib/auth.js";

type Req = {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
  [key: string]: unknown;
};
type Res = {
  status: (code: number) => Res;
  json: (body: unknown) => unknown;
  setHeader: (name: string, value: string | string[]) => void;
};

const CLIENT_IP_HEADER = "x-forwarded-for";

function clientIp(req: Req): string {
  const fwd = req.headers[CLIENT_IP_HEADER];
  if (typeof fwd === "string") {
    const first = fwd.split(",")[0]?.trim();
    return first || "unknown";
  }
  if (Array.isArray(fwd)) {
    const first = fwd[0];
    if (typeof first === "string") {
      const trimmed = first.split(",")[0]?.trim();
      return trimmed || "unknown";
    }
  }
  return "unknown";
}

export default async function handler(req: Req, res: Res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const ip = clientIp(req);
  const rate = checkLoginRateLimit(ip);
  if (!rate.allowed) {
    res.setHeader("Retry-After", String(rate.retryAfter ?? 60));
    return res.status(429).json({ error: "Too many login attempts. Try again later." });
  }

  try {
    const body = (await readJsonBody(req)) as { password?: string } | undefined;
    const password = typeof body?.password === "string" ? body.password : "";
    if (!password) return res.status(400).json({ error: "Password is required" });

    const ok = verifyPassword(password);
    if (!ok) return res.status(401).json({ error: "Invalid password" });

    const token = await createSessionToken();
    const csrf = generateCsrfToken();
    res.setHeader("Set-Cookie", [sessionCookie(token), csrfCookie(csrf)]);
    return res.status(200).json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Login failed";
    return res.status(500).json({ error: message });
  }
}
