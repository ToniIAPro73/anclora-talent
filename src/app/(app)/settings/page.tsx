import { AccessMethodsCard } from '@/components/settings/AccessMethodsCard';
import { requireUserId } from '@/lib/auth/guards';
import { resolveLocaleMessages } from '@/lib/i18n/messages';
import { readUiPreferences } from '@/lib/ui-preferences/preferences.server';

export const dynamic = 'force-dynamic';

export default async function SettingsPage({
  searchParams,
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireUserId();
  const { locale } = await readUiPreferences();
  const copy = resolveLocaleMessages(locale).settings;
  const params = (await searchParams) ?? {};
  const initialNotice =
    params.identity === 'linked' ? 'linked' : params.identity_error === 'link_conflict' ? 'link_conflict' : null;

  return (
    <div className="talent-dashboard-workspace">
      <h1 className="sr-only">{copy.title}</h1>
      <AccessMethodsCard initialNotice={initialNotice} />
    </div>
  );
}
