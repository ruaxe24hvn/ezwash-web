import crypto from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "ezwash_admin_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

const DEFAULT_ADMIN_USERNAME = "admin";
const DEFAULT_ADMIN_PASSWORD_SHA256 =
  "a9ff5be27eb9480cb17c78ffa55c7d50d31df311d9169d7eca1fdcf0c35d5e52";

export type AdminAuthMode = "env" | "default";

export function getAdminAuthMode(): AdminAuthMode {
  const hasEnvUser = Boolean(process.env.ADMIN_USERNAME?.trim());
  const hasEnvPass = Boolean(process.env.ADMIN_PASSWORD?.trim());
  return hasEnvUser || hasEnvPass ? "env" : "default";
}

function getExpectedUsername(): string {
  const envUsername = process.env.ADMIN_USERNAME?.trim();
  return envUsername || DEFAULT_ADMIN_USERNAME;
}

function getExpectedPasswordHashHex(): string {
  const envPassword = process.env.ADMIN_PASSWORD?.trim();
  if (envPassword && envPassword.length > 0) {
    return crypto.createHash("sha256").update(envPassword).digest("hex");
  }
  return DEFAULT_ADMIN_PASSWORD_SHA256;
}

function getSigningSecret(): string {
  const envSecret = process.env.ADMIN_SESSION_SECRET?.trim();
  if (envSecret) {
    return envSecret;
  }
  return crypto
    .createHash("sha256")
    .update(
      `ezwash-admin-session:${getExpectedUsername().toLowerCase()}:${getExpectedPasswordHashHex()}`
    )
    .digest("hex");
}

function safeEqualBytes(a: Buffer, b: Buffer): boolean {
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function safeEqualHash(a: string, b: string): boolean {
  const aHash = crypto.createHash("sha256").update(a).digest();
  const bHash = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(aHash, bHash);
}

export function verifyAdminCredentials(
  username: string,
  password: string
): boolean {
  const normalizedUser = username.trim().toLowerCase();
  const normalizedPassword = password.trim();
  if (!normalizedUser || !normalizedPassword) {
    return false;
  }

  const expectedUser = getExpectedUsername().toLowerCase();
  const userMatches = safeEqualHash(normalizedUser, expectedUser);

  const inputPassHash = crypto
    .createHash("sha256")
    .update(normalizedPassword)
    .digest();
  const expectedPassHash = Buffer.from(getExpectedPasswordHashHex(), "hex");
  const passMatches = safeEqualBytes(inputPassHash, expectedPassHash);

  return userMatches && passMatches;
}

function signPayload(payload: string): string {
  return crypto
    .createHmac("sha256", getSigningSecret())
    .update(payload)
    .digest("base64url");
}

export function createAdminSessionCookieValue(): {
  value: string;
  maxAge: number;
} {
  const expiresAt = Date.now() + SESSION_MAX_AGE_SECONDS * 1000;
  const nonce = crypto.randomBytes(12).toString("base64url");
  const payload = `${expiresAt}.${nonce}`;
  const signature = signPayload(payload);
  return {
    value: `${payload}.${signature}`,
    maxAge: SESSION_MAX_AGE_SECONDS,
  };
}

export function verifyAdminSessionToken(token: string | undefined): boolean {
  if (!token) return false;

  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [expiresAtStr, nonce, signature] = parts;
  if (!expiresAtStr || !nonce || !signature) return false;

  const expiresAt = Number(expiresAtStr);
  if (!Number.isFinite(expiresAt) || expiresAt < Date.now()) {
    return false;
  }

  const payload = `${expiresAtStr}.${nonce}`;
  const expectedSignature = signPayload(payload);
  return safeEqualHash(signature, expectedSignature);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
    return verifyAdminSessionToken(token);
  } catch {
    return false;
  }
}

export function getAdminCookieOptions(maxAge = SESSION_MAX_AGE_SECONDS) {
  return {
    name: ADMIN_COOKIE_NAME,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge,
  };
}
