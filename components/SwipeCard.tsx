'use client';

import { motion, useMotionValue, useTransform, type PanInfo } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { useT } from '@/lib/i18n/LocaleProvider';

export type Candidate = {
  id: string;
  name: string;
  age: number;
  bio: string | null;
  canton: string;
  city: string | null;
  originRegion: string;
  dialect: string | null;
  religion: string | null;
  photos: { url: string }[];
};

type Props = {
  candidate: Candidate;
  onSwipe: (dir: 'left' | 'right') => void;
  isTop: boolean;
};

export function SwipeCard({ candidate, onSwipe, isTop }: Props) {
  const { t } = useT();
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-220, 220], [-18, 18]);
  const likeOpacity = useTransform(x, [40, 140], [0, 1]);
  const nopeOpacity = useTransform(x, [-140, -40], [1, 0]);

  function handleDragEnd(_: unknown, info: PanInfo) {
    if (info.offset.x > 120 || info.velocity.x > 600) onSwipe('right');
    else if (info.offset.x < -120 || info.velocity.x < -600) onSwipe('left');
  }

  const photo = candidate.photos[0]?.url;
  const cantonLabel = t(`canton.${candidate.canton}`);
  const regionLabel = t(`region.${candidate.originRegion}`);

  return (
    <motion.div
      className="absolute inset-0"
      drag={isTop ? 'x' : false}
      style={{ x, rotate }}
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      whileTap={{ cursor: 'grabbing' }}
      exit={{ x: 0, opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
    >
      <div className="relative h-full overflow-hidden rounded-3xl bg-flag-black shadow-card">
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photo} alt={candidate.name} className="h-full w-full object-cover" draggable={false} />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-flag-gradient text-6xl font-bold text-white">
            {candidate.name[0]}
          </div>
        )}

        <motion.div className="stamp stamp-like" style={{ opacity: likeOpacity }}>
          {t('swipe.stamp.like')}
        </motion.div>
        <motion.div className="stamp stamp-nope" style={{ opacity: nopeOpacity }}>
          {t('swipe.stamp.nope')}
        </motion.div>

        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-5 text-white">
          <div className="flex items-baseline gap-2">
            <h3 className="font-display text-3xl font-bold">{candidate.name}</h3>
            <span className="text-2xl text-white/80">{candidate.age}</span>
          </div>
          <div className="mt-1 flex items-center gap-1 text-sm text-white/80">
            <MapPin size={14} />
            <span>
              {candidate.city ? `${candidate.city}, ` : ''}
              {cantonLabel}
            </span>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5 text-[11px]">
            <span className="rounded-full bg-flag-red/85 px-2 py-0.5 font-semibold">
              {regionLabel}
            </span>
            {candidate.dialect && (
              <span className="rounded-full bg-white/15 px-2 py-0.5">
                {t(`dialect.${candidate.dialect}`)}
              </span>
            )}
            {candidate.religion && (
              <span className="rounded-full bg-white/15 px-2 py-0.5">
                {t(`religion.${candidate.religion}`)}
              </span>
            )}
          </div>
          {candidate.bio && (
            <p className="mt-2 line-clamp-3 text-sm text-white/90">{candidate.bio}</p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
