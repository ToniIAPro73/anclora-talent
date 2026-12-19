import { redirect } from 'next/navigation';
import { RegisterPageContent } from '@/components/auth/RegisterPageContent';
import { getIdentityConfig, isAncloraIdentityEnabled } from '@/lib/anclora-identity/oidc';
import { resolveOAuthAvailability } from '@/lib/auth/oauth/availability';

export const dynamic = 'force-dynamic';

export default function SignUpPage() {
  if (isAncloraIdentityEnabled()) {
    // Local registration is closed while Identity is active (the API answers USE_ANCLORA_IDENTITY): accounts are created in the
    // verified registration hosted by Identity (TALENT_PUBLIC_SIGNUP_ENABLED); the local account is created on first Identity login.
    const { issuer, clientId } = getIdentityConfig('https://talent.invalid');
    redirect(`${issuer}/register/${encodeURIComponent(clientId)}`);
  }
  return <RegisterPageContent oauthAvailability={resolveOAuthAvailability()} />;
}
