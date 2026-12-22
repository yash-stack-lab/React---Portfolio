import { list, put, get } from "@vercel/blob";
import { isAuthed, readJsonBody, verifyCsrf } from "./_lib/auth.js";

type Req = {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
  [key: string]: unknown;
};
type Res = {
  status: (code: number) => Res;
  json: (body: unknown) => unknown;
  setHeader: (name: string, value: string) => void;
};

const BLOB_PATH = "portfolio-content.json";

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isValidContentShape(value: unknown): value is Record<string, unknown> {
  if (!isObject(value)) return false;
  return (
    isObject(value.site) &&
    Array.isArray(value.socials) &&
    isObject(value.profile) &&
    Array.isArray(value.skills) &&
    Array.isArray(value.experiences) &&
    Array.isArray(value.certifications) &&
    Array.isArray(value.lab)
  );
}

export default async function handler(req: Req, res: Res) {
  if (req.method === "GET") {
    try {
      const { blobs } = await list({ prefix: BLOB_PATH, limit: 5 });
      const match = blobs.find((b) => b.pathname === BLOB_PATH) ?? blobs[0];
      if (!match) {
        return res.status(404).json({ error: "No remote content yet" });
      }
      const signed = await get(BLOB_PATH, { access: "private" });
      if (!signed || signed.statusCode !== 200 || !signed.stream) {
        return res.status(404).json({ error: "No remote content yet" });
      }
      const chunks: Uint8Array[] = [];
      const reader = signed.stream.getReader();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) chunks.push(value);
      }
      const raw = Buffer.concat(chunks.map((c) => Buffer.from(c))).toString("utf8");
      const data = JSON.parse(raw);
      res.setHeader("Cache-Control", "no-store");
      return res.status(200).json(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      if (message.toLowerCase().includes("no token") || message.toLowerCase().includes("not found")) {
        return res.status(404).json({ error: "No remote content yet" });
      }
      return res.status(500).json({ error: message });
    }
  }

  if (req.method === "PUT") {
    const authed = await isAuthed(req);
    if (!authed) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const csrfHeader = Array.isArray(req.headers["x-xsrf-token"])
      ? req.headers["x-xsrf-token"][0]
      : req.headers["x-xsrf-token"];
    if (!verifyCsrf(req, csrfHeader)) {
      return res.status(403).json({ error: "CSRF token mismatch" });
    }

    try {
      const body = await readJsonBody(req);
      if (!isValidContentShape(body)) {
        return res.status(400).json({ error: "Invalid content shape" });
      }
      await put(BLOB_PATH, JSON.stringify(body, null, 2), {
        access: "private",
        addRandomSuffix: false,
        allowOverwrite: true,
        contentType: "application/json; charset=utf-8",
        cacheControlMaxAge: 0,
      });
      return res.status(200).json({ ok: true });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to save content";
      return res.status(500).json({ error: message });
    }
  }

  res.setHeader("Allow", "GET, PUT");
  return res.status(405).json({ error: "Method not allowed" });
}
