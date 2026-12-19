import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth/guards';
import {
  ExternalIdentityEmailConflictError,
  ExternalIdentityLinkConflictError,
  linkExternalIdentityToUser,
  loginWithExternalIdentity,
} from '@/lib/auth/oauth/identity';
import { createSession, SESSION_COOKIE_NAME, SESSION_COOKIE_OPTIONS } from '@/lib/auth/session';
import {
  AUTH_METHOD_COOKIE,
  getIdentityConfig,
  isAncloraIdentityEnabled,
  OIDC_STATE_COOKIE,
  verifyIdTokenClaims,
  verifyOidcState,
} from '@/lib/anclora-identity/oidc';

export async function GET(request: Request) {
  if (!isAncloraIdentityEnabled()) {
    return NextResponse.redirect(new URL('/sign-in?identity_error=unavailable', request.url));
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

  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const store = await cookies();
  const rawCookie = store.get(OIDC_STATE_COOKIE)?.value;
  store.delete(OIDC_STATE_COOKIE);

  const parsedState = rawCookie ? verifyOidcState(rawCookie, config.stateSecret) : null;
  if (
    !code ||
    !state ||
    !parsedState ||
    parsedState.state !== state ||
    typeof parsedState.verifier !== 'string' ||
    typeof parsedState.nonce !== 'string'
  ) {
    return NextResponse.redirect(new URL('/sign-in?identity_error=retry', request.url));
  }

  try {
    const basic = Buffer.from(`${config.clientId}:${config.clientSecret}`).toString('base64');
    const tokenRes = await fetch(`${config.issuer}/token`, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${basic}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        code,
        redirect_uri: config.redirectUri,
        code_verifier: parsedState.verifier,
      }).toString(),
    });
    if (!tokenRes.ok) {
      return NextResponse.redirect(new URL('/sign-in?identity_error=exchange', request.url));
    }
    const tokenData = (await tokenRes.json()) as { access_token?: string; id_token?: string };
    if (!tokenData.access_token) {
      return NextResponse.redirect(new URL('/sign-in?identity_error=exchange', request.url));
    }
    if (
      !verifyIdTokenClaims(tokenData.id_token, {
        issuer: config.issuer,
        clientId: config.clientId,
        nonce: parsedState.nonce,
      })
    ) {
      return NextResponse.redirect(new URL('/sign-in?identity_error=retry', request.url));
    }

    const userInfoRes = await fetch(`${config.issuer}/me`, {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });
    if (!userInfoRes.ok) {
      return NextResponse.redirect(new URL('/sign-in?identity_error=exchange', request.url));
    }
    const info = (await userInfoRes.json()) as {
      sub?: string;
      email?: string;
      name?: string;
      email_verified?: boolean;
    };

    if (!info.sub || info.email_verified !== true || !info.email) {
      return NextResponse.redirect(new URL('/sign-in?identity_error=email_unverified', request.url));
    }
    if (
      !verifyIdTokenClaims(tokenData.id_token, {
        issuer: config.issuer,
        clientId: config.clientId,
        nonce: parsedState.nonce,
        sub: info.sub,
      })
    ) {
      return NextResponse.redirect(new URL('/sign-in?identity_error=retry', request.url));
    }

    if (typeof parsedState.linkUserId === 'string') {
      // Explicit link: the current local session must still be the one that started the flow.
      const current = await getCurrentUser();
      if (!current || current.id !== parsedState.linkUserId) {
        return NextResponse.redirect(new URL('/sign-in?identity_error=link_session', request.url));
      }
      await linkExternalIdentityToUser(current.id, {
        provider: 'anclora-identity',
        providerAccountId: `${config.issuer}|${info.sub}`,
        email: info.email,
        fullName: info.name,
      });
      const linked = NextResponse.redirect(new URL('/settings?identity=linked', request.url));
      linked.cookies.set(AUTH_METHOD_COOKIE, 'identity', {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        path: '/',
        maxAge: 60 * 60 * 24 * 30,
      });
      return linked;
    }

    const user = await loginWithExternalIdentity({
      provider: 'anclora-identity',
      providerAccountId: `${config.issuer}|${info.sub}`,
      email: info.email,
      fullName: info.name,
    });

    const { token, expiresAt } = await createSession(user.id);
    const response = NextResponse.redirect(new URL('/dashboard', request.url));
    response.cookies.set(SESSION_COOKIE_NAME, token, {
      ...SESSION_COOKIE_OPTIONS,
      expires: expiresAt,
    });
    response.cookies.set(AUTH_METHOD_COOKIE, 'identity', {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      expires: expiresAt,
    });
    return response;
  } catch (error) {
    if (error instanceof ExternalIdentityEmailConflictError) {
      return NextResponse.redirect(new URL('/sign-in?identity_error=email_in_use', request.url));
    }
    if (error instanceof ExternalIdentityLinkConflictError) {
      return NextResponse.redirect(new URL('/settings?identity_error=link_conflict', request.url));
    }
    return NextResponse.redirect(new URL('/sign-in?identity_error=unavailable', request.url));
  }
}
