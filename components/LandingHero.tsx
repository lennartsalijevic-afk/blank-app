'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useT } from '@/lib/i18n/LocaleProvider';
import { LanguageSwitcher } from './LanguageSwitcher';

type DemoUser = { id: string; name: string; age: number; canton: string; photo: string | null };

export function LandingHero() {
  const { t } = useT();
  const [demoUsers, setDemoUsers] = useState<DemoUser[]>([]);

  useEffect(() => {
    fetch('/api/profiles/demo')
      .then((r) => (r.ok ? r.json() : { users: [] }))
      .then((d) => setDemoUsers(d.users ?? []))
      .catch(() => setDemoUsers([]));
  }, []);

  async function pickDemo(id: string) {
    await fetch('/api/session', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ userId: id }),
    });
    window.location.href = '/swipe';
  }

  return (
    <div className="flex flex-1 flex-col">
      <header className="eagle-bg flex items-center justify-between px-6 pt-6">
        <div className="flex items-center gap-2">
          <span className="inline-block h-3 w-5 rounded-sm bg-flag-red" />
          <span className="inline-block h-3 w-5 rounded-sm bg-flag-black" />
        </div>
        <LanguageSwitcher />
      </header>

      <main className="flex flex-1 flex-col justify-center px-6 py-12">
        <h1 className="font-display text-5xl font-bold leading-tight text-flag-black">
          {t('app.title')} <span className="text-flag-red">🦅</span>
        </h1>
        <p className="mt-3 text-lg text-ink/70">{t('app.tagline')}</p>
        <p className="mt-1 text-sm text-ink/50">{t('app.subtitle')}</p>

        <div className="mt-10 flex flex-col gap-3">
          <Link href="/onboarding" className="btn-primary w-full">
            {t('landing.cta.start')}
          </Link>
          {demoUsers.length > 0 && (
            <div className="mt-4">
              <p className="mb-2 text-sm font-medium text-ink/70">
                {t('landing.cta.demo')}
              </p>
              <div className="grid grid-cols-2 gap-2">
                {demoUsers.slice(0, 6).map((u) => (
                  <button
                    key={u.id}
                    onClick={() => pickDemo(u.id)}
                    className="flex items-center gap-2 rounded-2xl border border-ink/10 bg-white p-2 text-left transition hover:border-flag-red"
                  >
                    {u.photo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={u.photo}
                        alt={u.name}
                        className="h-10 w-10 rounded-full object-cover"
                      />
                    ) : (
                      <div className="h-10 w-10 rounded-full bg-flag-black/10" />
                    )}
                    <span className="text-sm">
                      <span className="block font-medium">{u.name}</span>
                      <span className="block text-xs text-ink/50">
                        {u.age} · {u.canton}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <footer className="px-6 pb-8 text-center text-xs text-ink/40">
        🇦🇱 × 🇨🇭 — Made with ❤️ in der Schweiz
      </footer>
    </div>
  );
}
