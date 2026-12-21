import { isAuthed } from "./_lib/auth.js";

type Req = { method?: string; headers: Record<string, string | string[] | undefined> };
type Res = {
  status: (code: number) => Res;
  json: (body: unknown) => unknown;
};

export default async function handler(req: Req, res: Res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  return res.status(200).json({ authenticated: await isAuthed(req) });
}
