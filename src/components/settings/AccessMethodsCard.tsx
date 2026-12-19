'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { KeyRound, ShieldCheck } from 'lucide-react';
import { StatusFlag } from '@/components/ui/StatusFlag';
import { useUiPreferences } from '@/components/providers/UiPreferencesProvider';
import { resolveLocaleMessages } from '@/lib/i18n/messages';

type Methods = {
  enabled: boolean;
  identityLinked: boolean;
  identityEmail: string | null;
  hasPassword: boolean;
  canUnlinkIdentity: boolean;
};

/**
 * "Access methods" (Pattern A1): shows whether Anclora Identity is linked and lets the signed-in person link it (explicit, from
 * the local session) or unlink it. The last access method is protected: Identity cannot be unlinked while it is the only one.
 */
export function AccessMethodsCard({ initialNotice }: { initialNotice?: 'linked' | 'link_conflict' | null }) {
  const { locale } = useUiPreferences();
  const copy = resolveLocaleMessages(locale).settings;
  const [methods, setMethods] = useState<Methods | null>(null);
  const [busy, setBusy] = useState<'link' | 'unlink' | null>(null);
  const [error, setError] = useState<string | null>(initialNotice === 'link_conflict' ? copy.errors.link_conflict : null);
  const [notice, setNotice] = useState<string | null>(initialNotice === 'linked' ? copy.linkedOk : null);

  const load = useCallback(async () => {
    try {
      const response = await fetch('/api/auth/anclora-identity/link', { cache: 'no-store' });
      if (!response.ok) throw new Error('load');
      setMethods((await response.json()) as Methods);
    } catch {
      setError(copy.errors.load);
    }
  }, [copy.errors.load]);

  useEffect(() => {
    void load();
  }, [load]);

  const unlink = async () => {
    if (!window.confirm(copy.unlinkConfirm)) return;
    setBusy('unlink');
    setError(null);
    setNotice(null);
    try {
      const response = await fetch('/api/auth/anclora-identity/link', { method: 'DELETE' });
      if (response.status === 409) setError(copy.lastMethod);
      else if (!response.ok) setError(copy.errors.unlink);
      else setNotice(copy.unlinkedOk);
      await load();
    } catch {
      setError(copy.errors.unlink);
    } finally {
      setBusy(null);
    }
  };

  const blocked = Boolean(methods?.identityLinked && !methods.canUnlinkIdentity);

  return (
    <section className="ac-surface-panel overflow-hidden p-8 text-[var(--text-primary)]" aria-labelledby="access-methods-title" data-testid="access-methods">
      <p className="ac-surface-panel__eyebrow">{copy.eyebrow}</p>
      <h2 id="access-methods-title" className="mt-3 text-2xl font-black tracking-tight">{copy.accessMethodsTitle}</h2>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--text-secondary)]">{copy.accessMethodsDescription}</p>

      {methods === null ? null : (
        <div className="mt-6 space-y-5">
          {methods.enabled ? (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="flex items-center gap-2 text-sm font-bold">
                  <ShieldCheck className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  {copy.identityLabel}
                  <span className="rounded-full border border-[var(--border-strong)] px-2.5 py-0.5 text-[11px] font-semibold" data-testid="identity-state">
                    {methods.identityLinked ? copy.identityLinked : copy.identityNotLinked}
                  </span>
                </p>
                {methods.identityLinked && methods.identityEmail ? (
                  <p className="mt-1 truncate text-xs text-[var(--text-tertiary)]">{copy.linkedAs} {methods.identityEmail}</p>
                ) : null}
              </div>
              <div className="ac-status-flag-anchor" style={{ minWidth: '9.5rem' }}>
                {methods.identityLinked ? (
                  <button
                    type="button"
                    onClick={unlink}
                    disabled={busy !== null || blocked}
                    aria-disabled={blocked}
                    data-testid="identity-unlink"
                    className="ac-button ac-button--compact"
                  >
                    {busy === 'unlink' ? copy.unlinking : copy.unlinkButton}
                  </button>
                ) : (
                  <a
                    href="/api/auth/anclora-identity/login?intent=link"
                    onClick={() => setBusy('link')}
                    data-testid="identity-link"
                    className="ac-button ac-button--compact ac-button--primary"
                  >
                    {busy === 'link' ? copy.linking : copy.linkButton}
                  </a>
                )}
                {blocked || error ? (
                  <StatusFlag testId="identity-flag" title={blocked ? copy.lastMethodTitle : copy.errorTitle} message={error ?? copy.lastMethod} />
                ) : null}
              </div>
            </div>
          ) : (
            <p className="text-sm text-[var(--text-tertiary)]">{copy.unavailable}</p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5">
            <p className="flex items-center gap-2 text-sm font-bold">
              <KeyRound className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              {copy.passwordLabel}
              <span className="rounded-full border border-[var(--border-strong)] px-2.5 py-0.5 text-[11px] font-semibold" data-testid="password-state">
                {methods.hasPassword ? copy.passwordSet : copy.passwordNotSet}
              </span>
            </p>
            {!methods.hasPassword ? (
              <Link href="/forgot-password" className="talent-auth-link text-xs font-semibold underline" data-testid="set-password">
                {copy.setPasswordLink}
              </Link>
            ) : null}
          </div>
          {!methods.hasPassword ? <p className="text-xs text-[var(--text-tertiary)]">{copy.passwordHint}</p> : null}
          {notice ? <p role="status" className="text-xs font-semibold text-[var(--accent)]" data-testid="access-notice">{notice}</p> : null}
        </div>
      )}
    </section>
  );
}
