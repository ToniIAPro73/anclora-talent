import { render, screen } from '@testing-library/react';
import { createElement } from 'react';
import { describe, expect, test, vi } from 'vitest';

vi.mock('next/image', () => ({
  default: ({ priority, alt = '', ...props }: React.ImgHTMLAttributes<HTMLImageElement> & { priority?: boolean }) => (
    createElement('img', { alt, ...props, 'data-priority': priority ? 'true' : undefined })
  ),
}));
vi.mock('next/link', () => ({
  default: ({ children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => <a {...props}>{children}</a>,
}));
vi.mock('next/navigation', () => ({ useRouter: () => ({ replace: vi.fn(), refresh: vi.fn() }) }));

import { resolveLocaleMessages } from '@/lib/i18n/messages';
import { LoginPageContent } from './LoginPageContent';

const copy = resolveLocaleMessages('es').auth;
const identity = { registerUrl: 'https://id.test/register/anclora-talent', recoverUrl: 'https://id.test/password/recover' };

describe('LoginPageContent with Anclora Identity', () => {
  test('offers Identity first, keeps local access, brand logo and no inline error block', () => {
    render(<LoginPageContent identity={{ ...identity, errorCode: 'email_in_use' }} />);
    expect(screen.getByTestId('identity-continue').getAttribute('href')).toBe('/api/auth/anclora-identity/login');
    expect(screen.getByLabelText('Login form')).toBeTruthy();
    expect(screen.getByAltText('Anclora Talent').getAttribute('src')).toBe('/brand/anclora-talent.png');
    expect(screen.getAllByText(copy.identityErrors.email_in_use).length).toBeGreaterThan(0);
    expect(screen.getByTestId('identity-flag')).toBeTruthy();
    expect(screen.queryByRole('alert')).toBeNull();
    expect(screen.getByText(copy.identityRegister).getAttribute('href')).toBe(identity.registerUrl);
  });

  test('without Identity there is no Identity button or flag', () => {
    render(<LoginPageContent />);
    expect(screen.queryByTestId('identity-continue')).toBeNull();
    expect(screen.queryByTestId('identity-flag')).toBeNull();
  });
});
