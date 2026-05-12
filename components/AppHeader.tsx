'use client';

import { LanguageSwitcher } from './LanguageSwitcher';
import { useT } from '@/lib/i18n/LocaleProvider';

export function AppHeader({ title, subtitle }: { title?: string; subtitle?: string }) {
  const { t } = useT();
  return (
    <header className="eagle-bg sticky top-0 z-20 flex items-center justify-between bg-paper/80 px-5 py-4 backdrop-blur">
      <div>
        <h1 className="font-display text-2xl font-bold leading-none text-flag-black">
          {title ?? t('app.title')}
          <span className="ml-1 text-flag-red">🦅</span>
        </h1>
        {subtitle && <p className="mt-1 text-xs text-ink/50">{subtitle}</p>}
      </div>
      <LanguageSwitcher />
    </header>
  );
}
