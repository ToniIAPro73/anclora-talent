import { AppShell } from '@/components/layout/AppShell';
import { isAncloraIdentityEnabled } from '@/lib/anclora-identity/oidc';
import { requireUser } from '@/lib/auth/guards';
import { hasAncloraIdentityLink } from '@/lib/auth/oauth/identity';

export default async function ProtectedLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await requireUser();

  const canLinkIdentity = isAncloraIdentityEnabled() && !(await hasAncloraIdentityLink(user.id));

  return (
    <AppShell user={user} canLinkIdentity={canLinkIdentity}>
      {children}
    </AppShell>
  );
}
