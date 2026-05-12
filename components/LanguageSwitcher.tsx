'use client';

import { useRouter } from 'next/navigation';
import { useT } from '@/lib/i18n/LocaleProvider';
import { LOCALES, type Locale } from '@/lib/constants';
import clsx from 'clsx';

export function LanguageSwitcher() {
  const { locale, setLocale } = useT();
  const router = useRouter();

  function pick(l: Locale) {
    setLocale(l);
    router.refresh();
  }

  return (
    <div className="inline-flex rounded-full border border-ink/10 bg-white p-1 text-xs font-medium">
      {LOCALES.map((l) => (
        <button
          key={l}
          onClick={() => pick(l)}
          className={clsx(
            'rounded-full px-3 py-1 transition',
            locale === l ? 'bg-flag-black text-white' : 'text-ink/60 hover:text-ink'
          )}
          aria-pressed={locale === l}
        >
          {l === 'de' ? 'DE' : 'SQ'}
        </button>
      ))}
    </div>
  );
}
