'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut, RefreshCw } from 'lucide-react';
import { useT } from '@/lib/i18n/LocaleProvider';

type Me = {
  id: string;
  name: string;
  age: number;
  canton: string;
  city: string | null;
  bio: string | null;
  originRegion: string;
  dialect: string | null;
  religion: string | null;
  photos: { url: string }[];
};

type Demo = { id: string; name: string; age: number; canton: string; photo: string | null };

export function ProfileView({ me, demoUsers }: { me: Me; demoUsers: Demo[] }) {
  const { t } = useT();
  const router = useRouter();
  const [showSwitch, setShowSwitch] = useState(false);

  async function switchUser(id: string) {
    await fetch('/api/session', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ userId: id }),
    });
    router.push('/swipe');
    router.refresh();
  }

  async function logout() {
    await fetch('/api/session', { method: 'DELETE' });
    router.push('/');
    router.refresh();
  }

  return (
    <main className="flex-1 px-5 py-4">
      <div className="card overflow-hidden">
        {me.photos[0] && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={me.photos[0].url} alt={me.name} className="h-56 w-full object-cover" />
        )}
        <div className="p-5">
          <h2 className="font-display text-3xl font-bold">
            {me.name} <span className="text-ink/60">{me.age}</span>
          </h2>
          <p className="mt-1 text-sm text-ink/60">
            {me.city ? `${me.city}, ` : ''}{t(`canton.${me.canton}`)}
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5 text-xs">
            <span className="rounded-full bg-flag-red/90 px-2 py-0.5 font-semibold text-white">
              {t(`region.${me.originRegion}`)}
            </span>
            {me.dialect && (
              <span className="rounded-full bg-ink/10 px-2 py-0.5">{t(`dialect.${me.dialect}`)}</span>
            )}
            {me.religion && (
              <span className="rounded-full bg-ink/10 px-2 py-0.5">{t(`religion.${me.religion}`)}</span>
            )}
          </div>
          {me.bio && <p className="mt-3 text-sm text-ink/80">{me.bio}</p>}
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-2">
        <button onClick={() => setShowSwitch((s) => !s)} className="btn-ghost w-full">
          <RefreshCw size={16} className="mr-2" /> {t('profile.switchUser')}
        </button>
        <button onClick={logout} className="btn-ghost w-full text-flag-red">
          <LogOut size={16} className="mr-2" /> {t('profile.logout')}
        </button>
      </div>

      {showSwitch && (
        <section className="mt-6">
          <h3 className="font-display text-xl font-bold">{t('profile.demoTitle')}</h3>
          <p className="mt-1 text-sm text-ink/60">{t('profile.demoHint')}</p>
          <ul className="mt-3 grid grid-cols-2 gap-2">
            {demoUsers.map((u) => (
              <li key={u.id}>
                <button
                  onClick={() => switchUser(u.id)}
                  className="flex w-full items-center gap-2 rounded-2xl border border-ink/10 bg-white p-2 text-left transition hover:border-flag-red"
                >
                  {u.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={u.photo} alt={u.name} className="h-10 w-10 rounded-full object-cover" />
                  ) : (
                    <div className="h-10 w-10 rounded-full bg-flag-black/10" />
                  )}
                  <span className="min-w-0 text-sm">
                    <span className="block truncate font-medium">{u.name}</span>
                    <span className="block text-xs text-ink/50">
                      {u.age} · {t(`canton.${u.canton}`)}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
