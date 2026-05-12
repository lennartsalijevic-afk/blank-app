'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Send } from 'lucide-react';
import clsx from 'clsx';
import { useT } from '@/lib/i18n/LocaleProvider';

type Message = { id: string; senderId: string; body: string; createdAt: string };
type Partner = { id: string; name: string; age: number; canton: string; photo: string | null };

export function ChatView({
  matchId,
  meId,
  partner,
  initialMessages,
}: {
  matchId: string;
  meId: string;
  partner: Partner;
  initialMessages: Message[];
}) {
  const { t } = useT();
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [body, setBody] = useState('');
  const [sending, setSending] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const lastTimestamp = messages.at(-1)?.createdAt ?? null;

  const poll = useCallback(async () => {
    const url = lastTimestamp
      ? `/api/messages/${matchId}?after=${encodeURIComponent(lastTimestamp)}`
      : `/api/messages/${matchId}`;
    try {
      const res = await fetch(url);
      if (!res.ok) return;
      const data = await res.json();
      const incoming: Message[] = (data.messages ?? []).map((m: any) => ({
        ...m,
        createdAt: typeof m.createdAt === 'string' ? m.createdAt : new Date(m.createdAt).toISOString(),
      }));
      if (incoming.length) {
        setMessages((prev) => {
          const seen = new Set(prev.map((m) => m.id));
          return [...prev, ...incoming.filter((m) => !seen.has(m.id))];
        });
      }
    } catch {
      // ignore
    }
  }, [matchId, lastTimestamp]);

  useEffect(() => {
    const id = setInterval(poll, 3000);
    return () => clearInterval(id);
  }, [poll]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages.length]);

  async function send() {
    const text = body.trim();
    if (!text || sending) return;
    setSending(true);
    setBody('');
    try {
      const res = await fetch(`/api/messages/${matchId}`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ body: text }),
      });
      const data = await res.json();
      if (data?.message) {
        const m = data.message;
        setMessages((prev) => [
          ...prev,
          {
            id: m.id,
            senderId: m.senderId,
            body: m.body,
            createdAt: typeof m.createdAt === 'string' ? m.createdAt : new Date(m.createdAt).toISOString(),
          },
        ]);
      }
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="flex flex-1 flex-col">
      <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-ink/10 bg-white/95 px-4 py-3 backdrop-blur">
        <Link href="/matches" aria-label="back" className="text-ink/70">
          <ArrowLeft size={22} />
        </Link>
        {partner.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={partner.photo}
            alt={partner.name}
            className="h-10 w-10 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-flag-black/10 font-bold">
            {partner.name[0]}
          </div>
        )}
        <div className="min-w-0">
          <p className="truncate font-semibold">
            {partner.name}, {partner.age}
          </p>
          <p className="truncate text-xs text-ink/50">{t(`canton.${partner.canton}`)}</p>
        </div>
      </header>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4">
        {messages.length === 0 && (
          <p className="mt-12 text-center text-sm text-ink/50">{t('chat.empty')}</p>
        )}
        <ul className="flex flex-col gap-2">
          {messages.map((m) => {
            const mine = m.senderId === meId;
            return (
              <li
                key={m.id}
                className={clsx('flex', mine ? 'justify-end' : 'justify-start')}
              >
                <div
                  className={clsx(
                    'max-w-[78%] rounded-2xl px-4 py-2 text-sm shadow-soft',
                    mine ? 'bg-flag-red text-white' : 'bg-white text-ink'
                  )}
                >
                  {m.body}
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="sticky bottom-14 z-10 flex items-center gap-2 border-t border-ink/10 bg-white px-3 py-2">
        <input
          className="input flex-1"
          placeholder={t('chat.placeholder')}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              send();
            }
          }}
          maxLength={1000}
        />
        <button
          onClick={send}
          disabled={!body.trim() || sending}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-flag-red text-white shadow-card transition active:scale-95 disabled:opacity-40"
          aria-label={t('chat.send')}
        >
          <Send size={20} />
        </button>
      </div>
    </div>
  );
}
