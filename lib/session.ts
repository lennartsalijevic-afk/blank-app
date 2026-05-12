import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { prisma } from './db';
import type { Locale } from './constants';

const UID_COOKIE = 'uid';
const LOCALE_COOKIE = 'locale';

export function getCurrentUserId(): string | null {
  return cookies().get(UID_COOKIE)?.value ?? null;
}

export async function getCurrentUser() {
  const id = getCurrentUserId();
  if (!id) return null;
  return prisma.user.findUnique({
    where: { id },
    include: { photos: { orderBy: { order: 'asc' } }, filter: true },
  });
}

export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) redirect('/onboarding');
  return user;
}

export function setCurrentUserCookie(id: string) {
  cookies().set(UID_COOKIE, id, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 365,
  });
}

export function clearCurrentUserCookie() {
  cookies().delete(UID_COOKIE);
}

export function getLocaleFromCookie(): Locale {
  const value = cookies().get(LOCALE_COOKIE)?.value;
  return value === 'sq' ? 'sq' : 'de';
}
