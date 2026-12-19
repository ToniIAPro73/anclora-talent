import { NextRequest, NextResponse } from 'next/server';
import { deleteSession, SESSION_COOKIE_NAME, SESSION_COOKIE_OPTIONS } from '@/lib/auth/session';
import { AUTH_METHOD_COOKIE, buildIdentityLogoutUrl } from '@/lib/anclora-identity/oidc';

export async function POST(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  if (token) {
    await deleteSession(token);
  }
  const hadIdentity = request.cookies.get(AUTH_METHOD_COOKIE)?.value === 'identity';

  let identityLogoutUrl: string | null = null;
  if (hadIdentity) {
    try {
      identityLogoutUrl = buildIdentityLogoutUrl(request.url);
    } catch {
      identityLogoutUrl = null;
    }
  }

  const response = NextResponse.json(
    identityLogoutUrl ? { ok: true, identityLogoutUrl } : { ok: true },
  );
  response.cookies.set(SESSION_COOKIE_NAME, '', { ...SESSION_COOKIE_OPTIONS, maxAge: 0 });
  response.cookies.set(AUTH_METHOD_COOKIE, '', {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 0,
  });
  return response;
}
