'use client';

import Link from 'next/link';
import { useT } from '@/lib/i18n/LocaleProvider';

type Item = {
  id: string;
  partner: { id: string; name: string; age: number; canton: string; photo: string | null };
  lastMessage: { body: string; senderId: string } | null;
};

export function MatchesList({ items, meId }: { items: Item[]; meId: string }) {
  const { t } = useT();

  if (items.length === 0) {
    return (
      <div className="rounded-3xl border-2 border-dashed border-ink/15 bg-white p-8 text-center">
        <p className="text-ink/60">{t('matches.empty')}</p>
        <Link href="/swipe" className="btn-primary mt-4">
          {t('nav.swipe')}
        </Link>
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      {items.map((it) => {
        const cantonLabel = t(`canton.${it.partner.canton}`);
        const preview = it.lastMessage
          ? `${it.lastMessage.senderId === meId ? '➜ ' : ''}${it.lastMessage.body}`
          : t('matches.lastmessage.empty');
        return (
          <li key={it.id}>
            <Link
              href={`/chat/${it.id}`}
              className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-soft transition hover:bg-flag-red/5"
            >
              {it.partner.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={it.partner.photo}
                  alt={it.partner.name}
                  className="h-14 w-14 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-flag-black/10 font-bold">
                  {it.partner.name[0]}
                </div>
              )}
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="truncate font-medium">{it.partner.name}, {it.partner.age}</span>
                  <span className="shrink-0 text-xs text-ink/40">{cantonLabel}</span>
                </div>
                <p className="truncate text-sm text-ink/55">{preview}</p>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
