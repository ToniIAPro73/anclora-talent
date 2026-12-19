import { LoginPageContent } from '@/components/auth/LoginPageContent';
import { getIdentityConfig, isAncloraIdentityEnabled } from '@/lib/anclora-identity/oidc';
import { resolveOAuthAvailability } from '@/lib/auth/oauth/availability';

// Social OAuth and Identity availability are read from process.env at request time.
export const dynamic = 'force-dynamic';

export default async function SignInPage({
  searchParams,
}: {
  searchParams?: Promise<{ identity_error?: string }>;
}) {
  const oauthAvailability = resolveOAuthAvailability();
  if (!isAncloraIdentityEnabled()) {
    return <LoginPageContent oauthAvailability={oauthAvailability} />;
  }

  const params = searchParams ? await searchParams : {};
  const { issuer, clientId } = getIdentityConfig('https://talent.invalid');
  return (
    <LoginPageContent
      oauthAvailability={oauthAvailability}
      identity={{
        errorCode: params.identity_error ?? null,
        registerUrl: `${issuer}/register/${encodeURIComponent(clientId)}`,
        recoverUrl: `${issuer}/password/recover?client_id=${encodeURIComponent(clientId)}`,
      }}
    />
  );
}
