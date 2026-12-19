import { NextResponse } from 'next/server';
import { AUTH_METHOD_COOKIE } from '@/lib/anclora-identity/oidc';
import { isAncloraIdentityEnabled } from '@/lib/anclora-identity/oidc';
import { getAccessMethods, LastAccessMethodError, unlinkAncloraIdentity } from '@/lib/auth/access-methods';
import { getCurrentUser } from '@/lib/auth/guards';

export const dynamic = 'force-dynamic';

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const methods = await getAccessMethods(user.id);
  return NextResponse.json({ enabled: isAncloraIdentityEnabled(), ...methods });
}

export async function DELETE() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    await unlinkAncloraIdentity(user.id);
  } catch (error) {
    if (error instanceof LastAccessMethodError) {
      return NextResponse.json({ error: 'LAST_ACCESS_METHOD' }, { status: 409 });
    }
    throw error;
  }
  const response = NextResponse.json({ ok: true });
  // Without a link the next sign-out must not bounce through Identity.
  response.cookies.set(AUTH_METHOD_COOKIE, '', { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 0 });
  return response;
}
