import { randomBytes } from 'node:crypto';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import {
  getIdentityConfig,
  IDENTITY_STATE_TTL_SECONDS,
  isAncloraIdentityEnabled,
  OIDC_STATE_COOKIE,
  pkcePair,
  signOidcState,
} from '@/lib/anclora-identity/oidc';

export async function GET(request: Request) {
  if (!isAncloraIdentityEnabled()) {
    return NextResponse.json({ error: 'ANCLORA_IDENTITY_DISABLED' }, { status: 404 });
  }

  let config;
  try {
    config = getIdentityConfig(request.url);
  } catch {
    return NextResponse.redirect(new URL('/sign-in?identity_error=unavailable', request.url));
  }
  if (!config.configured) {
    return NextResponse.redirect(new URL('/sign-in?identity_error=unavailable', request.url));
  }

  const state = randomBytes(24).toString('base64url');
  const nonce = randomBytes(24).toString('base64url');
  const { verifier, challenge } = pkcePair();
  const signed = signOidcState(
    { state, nonce, verifier, exp: Date.now() + IDENTITY_STATE_TTL_SECONDS * 1000 },
    config.stateSecret,
  );

  const store = await cookies();
  store.set(OIDC_STATE_COOKIE, signed, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: IDENTITY_STATE_TTL_SECONDS,
  });

  const authUrl = new URL(`${config.issuer}/auth`);
  authUrl.searchParams.set('response_type', 'code');
  authUrl.searchParams.set('client_id', config.clientId);
  authUrl.searchParams.set('redirect_uri', config.redirectUri);
  authUrl.searchParams.set('scope', 'openid profile email');
  authUrl.searchParams.set('state', state);
  authUrl.searchParams.set('nonce', nonce);
  authUrl.searchParams.set('code_challenge', challenge);
  authUrl.searchParams.set('code_challenge_method', 'S256');
  if (new URL(request.url).searchParams.get('prompt') === 'login') {
    authUrl.searchParams.set('prompt', 'login');
  }
  return NextResponse.redirect(authUrl);
}
