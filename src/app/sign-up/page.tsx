import { redirect } from 'next/navigation';
import { RegisterPageContent } from '@/components/auth/RegisterPageContent';
import { isAncloraIdentityEnabled } from '@/lib/anclora-identity/oidc';
import { resolveOAuthAvailability } from '@/lib/auth/oauth/availability';

export const dynamic = 'force-dynamic';

export default function SignUpPage() {
  if (isAncloraIdentityEnabled()) {
    // Local registration is closed while Identity is active (the API answers USE_ANCLORA_IDENTITY). Identity has no public
    // sign-up for Talent: a person with an Identity account gets a local account on first Identity login (Pattern A).
    redirect('/sign-in');
  }
  return <RegisterPageContent oauthAvailability={resolveOAuthAvailability()} />;
}
