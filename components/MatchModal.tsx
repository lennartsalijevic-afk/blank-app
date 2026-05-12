'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useT } from '@/lib/i18n/LocaleProvider';

type Partner = {
  id: string;
  name: string;
  photos?: { url: string }[];
};

export function MatchModal({
  match,
  me,
  onClose,
}: {
  match: { id: string; partner: Partner & { photos?: { url: string }[] } } | null;
  me: { name: string; photo: string | null };
  onClose: () => void;
}) {
  const { t } = useT();

  return (
    <AnimatePresence>
      {match && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-flag-black/85 p-6 backdrop-blur"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="w-full max-w-sm rounded-3xl bg-flag-red p-8 text-center text-white shadow-card"
            initial={{ scale: 0.7, y: 30 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.7, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 18 }}
          >
            <h2 className="font-display text-4xl font-extrabold">
              🦅 {t('match.title')}
            </h2>
            <p className="mt-2 text-white/85">{t('match.subtitle')}</p>

            <div className="my-6 flex items-center justify-center gap-4">
              <Avatar src={me.photo} name={me.name} />
              <span className="text-2xl">❤️</span>
              <Avatar src={match.partner.photos?.[0]?.url ?? null} name={match.partner.name} />
            </div>

            <div className="flex flex-col gap-2">
              <Link href={`/chat/${match.id}`} className="btn-secondary w-full bg-flag-black">
                {t('match.cta.message')}
              </Link>
              <button onClick={onClose} className="btn-ghost w-full text-flag-black">
                {t('match.cta.continue')}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Avatar({ src, name }: { src: string | null; name: string }) {
  return src ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={name}
      className="h-24 w-24 rounded-full border-4 border-white object-cover shadow-lg"
    />
  ) : (
    <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-flag-black text-3xl font-bold">
      {name[0]}
    </div>
  );
}
