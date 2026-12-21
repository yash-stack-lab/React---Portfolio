import { SignJWT, jwtVerify, type JWTPayload } from "jose";
import { timingSafeEqual } from "node:crypto";

type StreamLike = {
  on?: (event: string, listener: (...args: unknown[]) => void) => void;
};

export const COOKIE_NAME = "yk_admin";
const CSRF_COOKIE_NAME = "yk_csrf";
const SESSION_TTL_SECONDS = 60 * 60 * 12; // 12 hours
const MAX_BODY_BYTES = 1024 * 1024; // 1 MB

const JWT_SECRET = new TextEncoder().encode(
  process.env.ADMIN_SESSION_SECRET ?? ""
);

/**
 * Startup validation: refuse to boot if required secrets are missing or
 * still set to the .env.example placeholder values. Call this once at the
 * top of any handler that needs auth, or at module load.
 */
export function validateAuthConfig(): void {
  const password = process.env.ADMIN_PASSWORD;
  const secret = process.env.ADMIN_SESSION_SECRET;
  const problems: string[] = [];

  if (!password) {
    problems.push("ADMIN_PASSWORD is not set");
  } else if (
    password === "change-me-to-a-strong-password" ||
    password.length < 8
  ) {
    problems.push("ADMIN_PASSWORD is still set to the placeholder or is too short");
  }

  if (!secret) {
    problems.push("ADMIN_SESSION_SECRET is not set");
  } else if (
    secret === "replace-with-a-long-random-secret" ||
    secret.length < 16
  ) {
    problems.push("ADMIN_SESSION_SECRET is still set to the placeholder or is too short");
  }

  if (problems.length > 0) {
    throw new Error(`Auth config invalid: ${problems.join("; ")}`);
  }
}

/** Call once at module load to fail fast on misconfiguration. */
validateAuthConfig();

interface SessionPayload extends JWTPayload {
  sub: "admin";
}

export async function createSessionToken(): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  return await new SignJWT({ sub: "admin" })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setIssuedAt(now)
    .setExpirationTime(now + SESSION_TTL_SECONDS)
    .sign(JWT_SECRET);
}

export async function verifySessionToken(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload.sub === "admin" && typeof payload.exp === "number" && payload.exp > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
}

export function verifyPassword(input: string): boolean {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) throw new Error("ADMIN_PASSWORD is not set");
  const a = Buffer.from(input);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function parseCookies(header: string | undefined): Record<string, string> {
  if (!header) return {};
  const out: Record<string, string> = {};
  for (const part of header.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) out[key] = decodeURIComponent(val);
  }
  return out;
}

export function getSessionCookie(req: { headers: Record<string, string | string[] | undefined> }): string | undefined {
  const raw = req.headers.cookie;
  const header = Array.isArray(raw) ? raw[0] : raw;
  const cookies = parseCookies(header);
  return cookies[COOKIE_NAME];
}

export function getCsrfToken(req: { headers: Record<string, string | string[] | undefined> }): string | undefined {
  const raw = req.headers.cookie;
  const header = Array.isArray(raw) ? raw[0] : raw;
  const cookies = parseCookies(header);
  return cookies[CSRF_COOKIE_NAME];
}

export function isAuthed(req: { headers: Record<string, string | string[] | undefined> }): boolean | Promise<boolean> {
  return verifySessionToken(getSessionCookie(req));
}

export function sessionCookie(token: string): string {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${COOKIE_NAME}=${token}; HttpOnly; Path=/; SameSite=Strict; Max-Age=${SESSION_TTL_SECONDS}${secure}`;
}

export function csrfCookie(token: string): string {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  // CSRF cookie is readable by JS (no HttpOnly) so the client can echo it back in a header.
  return `${CSRF_COOKIE_NAME}=${token}; Path=/; SameSite=Strict; Max-Age=${SESSION_TTL_SECONDS}${secure}`;
}

export function clearSessionCookie(): string {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${COOKIE_NAME}=; HttpOnly; Path=/; SameSite=Strict; Max-Age=0${secure}; ${CSRF_COOKIE_NAME}=; Path=/; SameSite=Strict; Max-Age=0${secure}`;
}

export async function readJsonBody(
  req: { body?: unknown; [key: string]: unknown },
  maxBytes: number = MAX_BODY_BYTES
): Promise<unknown> {
  // Vercel may already parse JSON body
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") {
    if (Buffer.byteLength(req.body, "utf8") > maxBytes) {
      throw new Error("Request body too large");
    }
    try { return JSON.parse(req.body); } catch { return undefined; }
  }
  // Fallback: read stream with a size cap
  const streamReq = req as unknown as StreamLike;
  if (typeof streamReq.on === "function") {
    const chunks: Buffer[] = [];
    let total = 0;
    await new Promise<void>((resolve, reject) => {
      streamReq.on("data", (c: unknown) => {
        const buf = Buffer.from(c as Uint8Array);
        total += buf.length;
        if (total > maxBytes) {
          reject(new Error("Request body too large"));
          return;
        }
        chunks.push(buf);
      });
      streamReq.on("end", () => resolve());
      streamReq.on("error", reject);
    });
    const raw = Buffer.concat(chunks).toString("utf8").trim();
    if (!raw) return undefined;
    return JSON.parse(raw);
  }
  return undefined;
}

/**
 * In-memory login rate limiter (per-instance, per-IP).
 * Max 5 attempts per minute per IP.
 */
const LOGIN_MAX_ATTEMPTS = 5;
const LOGIN_WINDOW_MS = 60 * 1000;
const loginAttempts = new Map<string, { count: number; first: number }>();

export function checkLoginRateLimit(ip: string): { allowed: boolean; retryAfter?: number } {
  const now = Date.now();
  const record = loginAttempts.get(ip);

  if (!record) {
    loginAttempts.set(ip, { count: 1, first: now });
    return { allowed: true };
  }

  if (now - record.first > LOGIN_WINDOW_MS) {
    loginAttempts.set(ip, { count: 1, first: now });
    return { allowed: true };
  }

  if (record.count >= LOGIN_MAX_ATTEMPTS) {
    return { allowed: false, retryAfter: Math.ceil((record.first + LOGIN_WINDOW_MS - now) / 1000) };
  }

  record.count += 1;
  return { allowed: true };
}

export function generateCsrfToken(): string {
  return Buffer.from(crypto.randomUUID()).toString("base64url");
}

/**
 * Verifies a double-submit CSRF token: the cookie value must match the
 * X-XSRF-TOKEN header value.
 */
export function verifyCsrf(
  req: { headers: Record<string, string | string[] | undefined> },
  csrfTokenHeader: string | undefined
): boolean {
  const cookieToken = getCsrfToken(req);
  if (!cookieToken || !csrfTokenHeader) return false;
  const a = Buffer.from(csrfTokenHeader);
  const b = Buffer.from(cookieToken);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}
