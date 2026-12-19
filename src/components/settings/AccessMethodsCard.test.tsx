import { cleanup, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';

vi.mock('next/link', () => ({
  default: ({ children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => <a {...props}>{children}</a>,
}));

import { resolveLocaleMessages } from '@/lib/i18n/messages';
import { AccessMethodsCard } from './AccessMethodsCard';

const copy = resolveLocaleMessages('es').settings;
const base = { enabled: true, identityLinked: false, identityEmail: null as string | null, hasPassword: false, canUnlinkIdentity: false };

function mockMethods(methods: Partial<typeof base>) {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, status: 200, json: async () => ({ ...base, ...methods }) }));
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('AccessMethodsCard', () => {
  test('not linked: offers the explicit link, no unlink', async () => {
    mockMethods({ hasPassword: true });
    render(<AccessMethodsCard />);
    await waitFor(() => expect(screen.getByTestId('identity-link').getAttribute('href')).toBe('/api/auth/anclora-identity/login?intent=link'));
    expect(screen.getByTestId('identity-state').textContent).toBe(copy.identityNotLinked);
    expect(screen.queryByTestId('identity-unlink')).toBeNull();
  });

  test('linked as the only method: unlink is disabled and explained with a StatusFlag', async () => {
    mockMethods({ identityLinked: true, identityEmail: 'qa@example.test' });
    render(<AccessMethodsCard />);
    const unlink = await screen.findByTestId('identity-unlink');
    expect((unlink as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByTestId('identity-flag')).toBeTruthy();
    expect(screen.getByTestId('password-state').textContent).toBe(copy.passwordNotSet);
    expect(screen.getByTestId('set-password')).toBeTruthy();
  });

  test('linked with a local password: unlink is available and there is no incident flag', async () => {
    mockMethods({ identityLinked: true, identityEmail: 'qa@example.test', hasPassword: true, canUnlinkIdentity: true });
    render(<AccessMethodsCard />);
    const unlink = await screen.findByTestId('identity-unlink');
    expect((unlink as HTMLButtonElement).disabled).toBe(false);
    expect(screen.queryByTestId('identity-flag')).toBeNull();
  });
});
