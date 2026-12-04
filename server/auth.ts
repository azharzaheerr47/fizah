import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import type { Request, Response } from 'express';

export interface SessionTokenPayload {
  sid: string;
  sub: string;
  email: string;
  role: 'ADMIN';
  exp: number;
}

export interface SessionTokenResult {
  token: string;
  sessionId: string;
  expiresAt: number;
}

export const ADMIN_COOKIE_NAME = 'fk_admin_sid';

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(
  candidate: string,
  storedHash: string
): Promise<boolean> {
  if (!candidate || !storedHash) return false;
  // Support bcrypt hashes ($2a$, $2b$, $2y$)
  if (storedHash.startsWith('$2')) {
    return bcrypt.compare(candidate, storedHash);
  }
  // Support legacy scrypt salt:hex hashes gracefully
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, hashHex] = parts;
  if (!salt || !hashHex) return false;
  try {
    const expected = Buffer.from(hashHex, 'hex');
    const actual = crypto.scryptSync(candidate, salt, 64);
    if (expected.length !== actual.length) return false;
    return crypto.timingSafeEqual(expected, actual);
  } catch {
    return false;
  }
}

export function hashOpaqueToken(token: string): string {
  return crypto.createHash('sha256').update(token).digest('hex');
}

export function verifyConstantTimeString(candidate: string, target: string): boolean {
  const digestA = crypto.createHash('sha256').update(candidate).digest();
  const digestB = crypto.createHash('sha256').update(target).digest();
  return crypto.timingSafeEqual(digestA, digestB);
}

export function signSessionToken(
  secret: Buffer,
  admin: { id: string; email: string; role: 'ADMIN' },
  rememberMe = false
): SessionTokenResult {
  const ttlMs = rememberMe ? 7 * 24 * 60 * 60 * 1000 : 12 * 60 * 60 * 1000;
  const expiresAt = Date.now() + ttlMs;
  const sessionId = crypto.randomBytes(18).toString('hex');
  const payloadObj: SessionTokenPayload = {
    sid: sessionId,
    sub: admin.id,
    email: admin.email,
    role: admin.role,
    exp: expiresAt,
  };
  const payload = Buffer.from(JSON.stringify(payloadObj), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('base64url');
  return {
    token: `${payload}.${sig}`,
    sessionId,
    expiresAt,
  };
}

export function verifySessionToken(
  token: string,
  secret: Buffer
): SessionTokenPayload | null {
  if (!token || typeof token !== 'string') return null;
  const dotIdx = token.indexOf('.');
  if (dotIdx <= 0) return null;
  const payload = token.slice(0, dotIdx);
  const sig = token.slice(dotIdx + 1);
  if (!payload || !sig) return null;

  try {
    const expectedSig = crypto
      .createHmac('sha256', secret)
      .update(payload)
      .digest('base64url');
    const a = Buffer.from(sig, 'utf8');
    const b = Buffer.from(expectedSig, 'utf8');
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      return null;
    }
    const decoded = JSON.parse(
      Buffer.from(payload, 'base64url').toString('utf8')
    ) as Partial<SessionTokenPayload>;
    if (
      typeof decoded.sid !== 'string' ||
      typeof decoded.sub !== 'string' ||
      typeof decoded.email !== 'string' ||
      decoded.role !== 'ADMIN' ||
      typeof decoded.exp !== 'number'
    ) {
      return null;
    }
    if (Date.now() >= decoded.exp) {
      return null;
    }
    return decoded as SessionTokenPayload;
  } catch {
    return null;
  }
}

export function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  const result: Record<string, string> = {};
  if (!cookieHeader) return result;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    try {
      result[key] = decodeURIComponent(val);
    } catch {
      result[key] = val;
    }
  }
  return result;
}

export function extractSessionTokenFromRequest(req: Request): string | null {
  const cookies = parseCookies(req.headers.cookie);
  if (cookies[ADMIN_COOKIE_NAME]) {
    return cookies[ADMIN_COOKIE_NAME];
  }
  const authHeader = req.headers.authorization || '';
  const match = /^Bearer\s+(.+)$/i.exec(authHeader);
  return match ? match[1] : null;
}

export function setAuthCookie(
  res: Response,
  token: string,
  expiresAt: number
): void {
  const maxAgeSeconds = Math.max(60, Math.floor((expiresAt - Date.now()) / 1000));
  const cookieParts = [
    `${ADMIN_COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    `Max-Age=${maxAgeSeconds}`,
    'HttpOnly',
    'Secure',
    'SameSite=None',
    'Partitioned',
  ];
  res.setHeader('Set-Cookie', cookieParts.join('; '));
}

export function clearAuthCookie(res: Response): void {
  const cookieParts = [
    `${ADMIN_COOKIE_NAME}=`,
    'Path=/',
    'Max-Age=0',
    'HttpOnly',
    'Secure',
    'SameSite=None',
    'Partitioned',
  ];
  res.setHeader('Set-Cookie', cookieParts.join('; '));
}
