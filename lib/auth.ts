import bcrypt from "bcryptjs";
import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { SESSION_COOKIE_NAME, SESSION_MAX_AGE_SECONDS } from "@/lib/auth-constants";
import { findUserByEmail } from "@/repositories/user-repository";

export type AuthUser = {
  id: string;
  email: string;
  name: string;
};

export type AuthSession = {
  user: AuthUser;
};

type SessionPayload = {
  userId: string;
  email: string;
  name: string;
  exp: number;
};

function getAuthSecret() {
  const configured = process.env.AUTH_SECRET ?? process.env.NEXTAUTH_SECRET;
  if (configured) return configured;
  if (process.env.NODE_ENV !== "production") return "dev-only-change-me-auth-secret";
  throw new Error("AUTH_SECRET is required in production.");
}

function sign(value: string) {
  return createHmac("sha256", getAuthSecret()).update(value).digest("base64url");
}

function encodePayload(payload: SessionPayload) {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = sign(body);
  return `${body}.${signature}`;
}

function decodePayload(token: string): SessionPayload | null {
  const [body, signature] = token.split(".");
  if (!body || !signature) return null;

  const expectedSignature = sign(body);
  const providedBuffer = Buffer.from(signature, "base64url");
  const expectedBuffer = Buffer.from(expectedSignature, "base64url");
  if (providedBuffer.length !== expectedBuffer.length) return null;
  if (!timingSafeEqual(providedBuffer, expectedBuffer)) return null;

  const parsed = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as SessionPayload;
  if (!parsed?.userId || !parsed?.email || !parsed?.name || !parsed?.exp) return null;
  if (parsed.exp <= Math.floor(Date.now() / 1000)) return null;
  return parsed;
}

export async function authenticateUser(email: string, password: string): Promise<AuthUser | null> {
  const normalizedEmail = email.toLowerCase().trim();
  if (!normalizedEmail || !password) return null;

  const user = await findUserByEmail(normalizedEmail);
  if (!user) return null;

  const isValidPassword = await bcrypt.compare(password, String(user.passwordHash));
  if (!isValidPassword) return null;

  return {
    id: String(user._id),
    name: String(user.name),
    email: String(user.email),
  };
}

export function createSessionToken(user: AuthUser) {
  const exp = Math.floor(Date.now() / 1000) + SESSION_MAX_AGE_SECONDS;
  return encodePayload({
    userId: user.id,
    email: user.email,
    name: user.name,
    exp,
  });
}

export function parseSessionToken(token: string | undefined | null): AuthSession | null {
  if (!token) return null;
  const payload = decodePayload(token);
  if (!payload) return null;
  return {
    user: {
      id: payload.userId,
      email: payload.email,
      name: payload.name,
    },
  };
}

export async function getAuthSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return parseSessionToken(token);
}

export async function requireAuthSession() {
  const session = await getAuthSession();
  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }
  return session;
}
