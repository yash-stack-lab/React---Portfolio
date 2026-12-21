import { clearSessionCookie, verifyCsrf, getCsrfToken } from "./_lib/auth.js";

type Req = { method?: string; headers: Record<string, string | string[] | undefined> };
type Res = {
  status: (code: number) => Res;
  json: (body: unknown) => unknown;
  setHeader: (name: string, value: string) => void;
};

export default async function handler(req: Req, res: Res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const csrfHeader = Array.isArray(req.headers["x-xsrf-token"])
    ? req.headers["x-xsrf-token"][0]
    : req.headers["x-xsrf-token"];
  if (!verifyCsrf(req, csrfHeader)) {
    return res.status(403).json({ error: "CSRF token mismatch" });
  }

  res.setHeader("Set-Cookie", clearSessionCookie());
  return res.status(200).json({ ok: true });
}
