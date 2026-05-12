'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import { Heart, X } from 'lucide-react';
import { useT } from '@/lib/i18n/LocaleProvider';
import { SwipeCard, type Candidate } from './SwipeCard';
import { MatchModal } from './MatchModal';

type Me = { id: string; name: string; photo: string | null };

type MatchResult = {
  id: string;
  partner: { id: string; name: string; photos?: { url: string }[] };
};

export function SwipeDeck({ me, initial }: { me: Me; initial: Candidate[] }) {
  const { t } = useT();
  const [deck, setDeck] = useState<Candidate[]>(initial);
  const [match, setMatch] = useState<MatchResult | null>(null);
  const [loading, setLoading] = useState(false);
  const inFlight = useRef(false);

  const fetchMore = useCallback(async () => {
    if (inFlight.current) return;
    inFlight.current = true;
    setLoading(true);
    try {
      const res = await fetch('/api/profiles?limit=10');
      if (!res.ok) return;
      const data = await res.json();
      setDeck((prev) => {
        const existing = new Set(prev.map((c) => c.id));
        const next = (data.candidates as Candidate[]).filter((c) => !existing.has(c.id));
        return [...prev, ...next];
      });
    } finally {
      setLoading(false);
      inFlight.current = false;
    }
  }, []);

  useEffect(() => {
    if (deck.length < 3) fetchMore();
  }, [deck.length, fetchMore]);

  async function swipe(dir: 'left' | 'right') {
    const top = deck[0];
    if (!top) return;
    setDeck((d) => d.slice(1));
    try {
      const res = await fetch('/api/swipes', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ targetId: top.id, liked: dir === 'right' }),
      });
      const data = await res.json();
      if (data?.match) setMatch(data.match);
    } catch {
      // silent — prototype
    }
  }

  const top = deck[0];
  const next = deck[1];

  return (
    <div className="flex flex-1 flex-col">
      <div className="relative flex flex-1 items-center justify-center px-4">
        <div className="relative aspect-[3/4] w-full max-w-sm">
          <AnimatePresence>
            {next && (
              <motion.div
                key={`bg-${next.id}`}
                className="absolute inset-0 scale-95 opacity-60"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
              >
                <SwipeCard candidate={next} onSwipe={() => undefined} isTop={false} />
              </motion.div>
            )}
            {top && (
              <SwipeCard key={top.id} candidate={top} onSwipe={swipe} isTop />
            )}
          </AnimatePresence>

          {!top && (
            <div className="flex h-full flex-col items-center justify-center rounded-3xl border-2 border-dashed border-ink/15 bg-white p-8 text-center">
              <h3 className="font-display text-2xl font-bold">{t('swipe.empty.title')}</h3>
              <p className="mt-2 text-sm text-ink/60">
                {loading ? t('common.loading') : t('swipe.empty.text')}
              </p>
              <Link href="/filters" className="btn-primary mt-4">
                {t('swipe.empty.cta')}
              </Link>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-center gap-6 py-6">
        <button
          onClick={() => swipe('left')}
          disabled={!top}
          aria-label={t('swipe.pass')}
          className="flex h-16 w-16 items-center justify-center rounded-full border border-ink/15 bg-white text-flag-black shadow-soft transition active:scale-95 disabled:opacity-40"
        >
          <X size={28} strokeWidth={3} />
        </button>
        <button
          onClick={() => swipe('right')}
          disabled={!top}
          aria-label={t('swipe.like')}
          className="flex h-20 w-20 items-center justify-center rounded-full bg-flag-red text-white shadow-card transition active:scale-95 disabled:opacity-40"
        >
          <Heart size={34} fill="#D4AF37" stroke="#D4AF37" strokeWidth={2} />
        </button>
      </div>

      <MatchModal match={match} me={me} onClose={() => setMatch(null)} />
    </div>
  );
}
