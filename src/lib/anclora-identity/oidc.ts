import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

export const IDENTITY_CLIENT_ID = 'anclora-talent';
export const OIDC_STATE_COOKIE = 'anclora_talent_oidc_state';
export const AUTH_METHOD_COOKIE = 'anclora_talent_auth_method';
export const IDENTITY_STATE_TTL_SECONDS = 600;

export function isAncloraIdentityEnabled(): boolean {
  return process.env.ANCLORA_IDENTITY_ENABLED === 'true';
}

export function getIdentityStateSecret(): string {
  const secret = (process.env.ANCLORA_IDENTITY_SESSION_SECRET || '').trim();
  if (secret) return secret;
  if (process.env.NODE_ENV === 'production') {
    throw new Error('ANCLORA_IDENTITY_SESSION_SECRET must be set in production.');
  }
  return 'anclora-talent-local-dev-identity-secret';
}

export function getIdentityConfig(requestUrl: string) {
  const issuer = (process.env.ANCLORA_IDENTITY_ISSUER_URL || 'https://anclora-identity.anclora.com').replace(/\/$/, '');
  const clientId = (process.env.ANCLORA_IDENTITY_CLIENT_ID || IDENTITY_CLIENT_ID).trim();
  const clientSecret = (process.env.ANCLORA_IDENTITY_CLIENT_SECRET || '').trim();
  const origin = new URL(requestUrl).origin;
  const redirectUri = (
    process.env.ANCLORA_IDENTITY_REDIRECT_URI || `${origin}/api/auth/anclora-identity/callback`
  ).trim();
  const stateSecret = getIdentityStateSecret();
  const configured = Boolean(clientSecret && stateSecret && issuer && clientId && redirectUri);
  return { issuer, clientId, clientSecret, redirectUri, stateSecret, origin, configured };
}

export function pkcePair() {
  const verifier = randomBytes(32).toString('base64url');
  const challenge = createHash('sha256').update(verifier).digest('base64url');
  return { verifier, challenge };
}

export function signOidcState(payload: Record<string, unknown>, secret: string): string {
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = createHmac('sha256', secret).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifyOidcState(token: string, secret: string): Record<string, unknown> | null {
  const [encoded, sig] = token.split('.');
  if (!encoded || !sig) return null;
  const expected = createHmac('sha256', secret).update(encoded).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    const data = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as Record<string, unknown>;
    if (typeof data.exp === 'number' && data.exp < Date.now()) return null;
    return data;
  } catch {
    return null;
  }
}

export function decodeJwtPayload(jwt: string): Record<string, unknown> | null {
  const parts = jwt.split('.');
  if (parts.length !== 3 || !parts[1]) return null;
  try {
    return JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8')) as Record<string, unknown>;
  } catch {
    return null;
  }
}

export function verifyIdTokenClaims(
  idToken: string | undefined,
  expected: { issuer: string; clientId: string; nonce: string; sub?: string },
): boolean {
  if (!idToken) return false;
  const payload = decodeJwtPayload(idToken);
  if (!payload) return false;
  const iss = typeof payload.iss === 'string' ? payload.iss.replace(/\/$/, '') : '';
  if (iss !== expected.issuer.replace(/\/$/, '')) return false;
  const aud = payload.aud;
  const audOk = aud === expected.clientId || (Array.isArray(aud) && aud.includes(expected.clientId));
  if (!audOk) return false;
  if (payload.nonce !== expected.nonce) return false;
  if (typeof payload.exp !== 'number' || payload.exp * 1000 < Date.now() - 30_000) return false;
  if (expected.sub && payload.sub !== expected.sub) return false;
  return true;
}

export function buildIdentityLogoutUrl(requestUrl: string): string {
  const { issuer, clientId, origin } = getIdentityConfig(requestUrl);
  const endUrl = new URL(`${issuer}/session/end`);
  endUrl.searchParams.set('client_id', clientId);
  endUrl.searchParams.set('post_logout_redirect_uri', `${origin}/`);
  return endUrl.toString();
}
