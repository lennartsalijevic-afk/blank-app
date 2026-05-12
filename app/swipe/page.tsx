import { prisma } from '@/lib/db';
import { buildCandidateWhere } from '@/lib/filters';
import { requireUser } from '@/lib/session';
import { AppHeader } from '@/components/AppHeader';
import { BottomNav } from '@/components/BottomNav';
import { SwipeDeck } from '@/components/SwipeDeck';

export const dynamic = 'force-dynamic';

export default async function SwipePage() {
  const me = await requireUser();
  const swipes = await prisma.swipe.findMany({
    where: { swiperId: me.id },
    select: { targetId: true },
  });
  const excluded = swipes.map((s) => s.targetId);
  const where = buildCandidateWhere(me, me.filter, excluded);
  const candidates = await prisma.user.findMany({
    where,
    take: 10,
    orderBy: { createdAt: 'desc' },
    include: { photos: { orderBy: { order: 'asc' } } },
  });

  return (
    <>
      <AppHeader />
      <SwipeDeck
        me={{ id: me.id, name: me.name, photo: me.photos[0]?.url ?? null }}
        initial={candidates.map((c) => ({
          id: c.id,
          name: c.name,
          age: c.age,
          bio: c.bio,
          canton: c.canton,
          city: c.city,
          originRegion: c.originRegion,
          dialect: c.dialect,
          religion: c.religion,
          photos: c.photos.map((p) => ({ url: p.url })),
        }))}
      />
      <BottomNav />
    </>
  );
}
