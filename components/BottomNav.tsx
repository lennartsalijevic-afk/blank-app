'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Flame, Heart, SlidersHorizontal, UserCircle } from 'lucide-react';
import clsx from 'clsx';
import { useT } from '@/lib/i18n/LocaleProvider';

export function BottomNav() {
  const pathname = usePathname();
  const { t } = useT();

  const items = [
    { href: '/swipe', label: t('nav.swipe'), Icon: Flame },
    { href: '/matches', label: t('nav.matches'), Icon: Heart },
    { href: '/filters', label: t('nav.filters'), Icon: SlidersHorizontal },
    { href: '/profile', label: t('nav.profile'), Icon: UserCircle },
  ];

  return (
    <nav className="sticky bottom-0 z-30 border-t border-ink/10 bg-white/95 px-2 py-2 backdrop-blur">
      <ul className="flex items-center justify-between">
        {items.map(({ href, label, Icon }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                className={clsx(
                  'flex flex-col items-center gap-0.5 rounded-2xl py-1.5 text-[10px] font-medium transition',
                  active ? 'text-flag-red' : 'text-ink/50 hover:text-ink'
                )}
              >
                <Icon size={22} strokeWidth={active ? 2.5 : 2} />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
