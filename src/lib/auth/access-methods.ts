import 'server-only';
import { and, eq } from 'drizzle-orm';
import { getDb } from '@/lib/db';
import { oauthIdentities, users } from '@/lib/db/schema';

export class LastAccessMethodError extends Error {
  constructor() {
    super('Anclora Identity is the only access method of this account.');
    this.name = 'LastAccessMethodError';
  }
}

export type AccessMethods = {
  identityLinked: boolean;
  identityEmail: string | null;
  /** The account has a local password (set by the person, e.g. through password recovery). */
  hasPassword: boolean;
  /** Linked social providers other than Anclora Identity. */
  otherProviders: number;
  /** Anclora Identity may be unlinked only while another valid method remains. */
  canUnlinkIdentity: boolean;
};

export async function getAccessMethods(userId: string): Promise<AccessMethods> {
  const db = getDb();
  const [user] = await db.select({ passwordHash: users.passwordHash }).from(users).where(eq(users.id, userId)).limit(1);
  const rows = await db
    .select({ provider: oauthIdentities.provider, email: oauthIdentities.email })
    .from(oauthIdentities)
    .where(eq(oauthIdentities.userId, userId));
  const identity = rows.find((row) => row.provider === 'anclora-identity');
  const hasPassword = Boolean(user?.passwordHash);
  const otherProviders = rows.filter((row) => row.provider !== 'anclora-identity').length;
  return {
    identityLinked: Boolean(identity),
    identityEmail: identity?.email ?? null,
    hasPassword,
    otherProviders,
    canUnlinkIdentity: Boolean(identity) && (hasPassword || otherProviders > 0),
  };
}

/** Removes only the Anclora Identity link of `userId`; refuses when it is the last access method. Projects are untouched. */
export async function unlinkAncloraIdentity(userId: string): Promise<void> {
  const methods = await getAccessMethods(userId);
  if (!methods.identityLinked) return;
  if (!methods.canUnlinkIdentity) throw new LastAccessMethodError();
  await getDb()
    .delete(oauthIdentities)
    .where(and(eq(oauthIdentities.userId, userId), eq(oauthIdentities.provider, 'anclora-identity')));
}
