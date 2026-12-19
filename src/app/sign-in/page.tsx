import { ShieldCheck } from 'lucide-react';
import { LoginPageContent } from '@/components/auth/LoginPageContent';
import { isAncloraIdentityEnabled } from '@/lib/anclora-identity/oidc';
import { resolveOAuthAvailability } from '@/lib/auth/oauth/availability';

// Social OAuth and Identity availability are read from process.env at request time.
export const dynamic = 'force-dynamic';

const IDENTITY_ERROR_MESSAGES: Record<string, string> = {
  email_in_use:
    'Ya existe una cuenta local con ese correo. Por seguridad no se vincula automáticamente; usa tu método de acceso actual.',
  email_unverified: 'Debes verificar tu correo en Anclora Identity antes de acceder.',
  retry: 'La sesión de autenticación caducó o no es válida. Inténtalo de nuevo.',
  exchange: 'No se pudo completar el intercambio con Anclora Identity.',
  unavailable: 'Anclora Identity no está disponible en este momento.',
};

export default async function SignInPage({
  searchParams,
}: {
  searchParams?: Promise<{ identity_error?: string }>;
}) {
  if (isAncloraIdentityEnabled()) {
    const params = searchParams ? await searchParams : {};
    const identityError = params.identity_error
      ? IDENTITY_ERROR_MESSAGES[params.identity_error] ?? IDENTITY_ERROR_MESSAGES.unavailable
      : null;

    return (
      <main
        className="flex min-h-screen items-center justify-center p-4"
        style={{
          background:
            'radial-gradient(circle at top, rgba(212, 175, 55, 0.14), transparent 42%), linear-gradient(135deg, #0b0e14 0%, #111622 100%)',
        }}
      >
        <div
          className="flex w-full max-w-[460px] flex-col items-center justify-center gap-4 rounded-3xl border border-amber-400/25 bg-[#0f141e]/90 px-7 py-6 text-center shadow-[0_32px_80px_-40px_rgba(212,175,55,0.42)] backdrop-blur-xl"
          style={{ minHeight: '560px' }}
        >
          <div
            className="mb-1 flex items-center justify-center text-lg font-bold tracking-wider text-amber-300"
            style={{ width: '50px', height: '50px', filter: 'drop-shadow(0 12px 24px rgba(0, 0, 0, 0.30))' }}
            aria-hidden="true"
          >
            AT
          </div>
          <div
            className="h-px w-[50px]"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.75), transparent)' }}
          />
          <h1 className="m-0 text-sm font-bold text-slate-50">Anclora Talent</h1>
          <p className="m-0 max-w-[340px] text-xs leading-relaxed text-slate-300">
            Accede a tus proyectos editoriales con tu identidad verificada de Anclora.
          </p>
          {identityError ? (
            <p
              role="alert"
              className="m-0 w-full rounded-lg border border-red-400/40 bg-red-500/10 px-3 py-2 text-xs text-red-200"
            >
              {identityError}
            </p>
          ) : null}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a
            href="/api/auth/anclora-identity/login"
            className="flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-amber-500 text-sm font-semibold text-slate-950 no-underline shadow-md transition-all hover:bg-amber-400"
          >
            <ShieldCheck size={16} aria-hidden="true" />
            Continuar con Anclora Identity
          </a>
          <p className="m-0 text-[11px] text-slate-400">
            Autenticación segura por Anclora Identity
          </p>
        </div>
      </main>
    );
  }

  return <LoginPageContent oauthAvailability={resolveOAuthAvailability()} />;
}
