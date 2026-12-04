import crypto from 'node:crypto';

export interface SessionTokenResult {
  token: string;
  expiresAt: number;
}

export function hashPasscode(passcode: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(passcode, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPasscodeHash(passcode: string, stored: string): boolean {
  const parts = stored.split(':');
  if (parts.length !== 2) return false;
  const [salt, hashHex] = parts;
  if (!salt || !hashHex) return false;
  try {
    const expected = Buffer.from(hashHex, 'hex');
    const actual = crypto.scryptSync(passcode, salt, 64);
    if (expected.length !== actual.length) return false;
    return crypto.timingSafeEqual(expected, actual);
  } catch {
    return false;
  }
}

export function verifyConstantTimeString(candidate: string, target: string): boolean {
  const digestA = crypto.createHash('sha256').update(candidate).digest();
  const digestB = crypto.createHash('sha256').update(target).digest();
  return crypto.timingSafeEqual(digestA, digestB);
}

export function signSessionToken(
  secret: Buffer,
  ttlMs = 12 * 60 * 60 * 1000
): SessionTokenResult {
  const expiresAt = Date.now() + ttlMs;
  const payload = Buffer.from(
    JSON.stringify({
      sub: 'admin',
      exp: expiresAt,
      nonce: crypto.randomBytes(12).toString('hex'),
    }),
    'utf8'
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('base64url');
  return {
    token: `${payload}.${sig}`,
    expiresAt,
  };
}

export function verifySessionToken(token: string, secret: Buffer): boolean {
  if (!token || typeof token !== 'string') return false;
  const dotIdx = token.indexOf('.');
  if (dotIdx <= 0) return false;
  const payload = token.slice(0, dotIdx);
  const sig = token.slice(dotIdx + 1);
  if (!payload || !sig) return false;

  try {
    const expectedSig = crypto
      .createHmac('sha256', secret)
      .update(payload)
      .digest('base64url');
    const a = Buffer.from(sig, 'utf8');
    const b = Buffer.from(expectedSig, 'utf8');
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      return false;
    }
    const decoded = JSON.parse(
      Buffer.from(payload, 'base64url').toString('utf8')
    ) as { sub?: string; exp?: number };
    if (decoded.sub !== 'admin' || typeof decoded.exp !== 'number') {
      return false;
    }
    return Date.now() < decoded.exp;
  } catch {
    return false;
  }
}
