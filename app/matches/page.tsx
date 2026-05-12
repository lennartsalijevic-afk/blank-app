import Link from 'next/link';
import { prisma } from '@/lib/db';
import { requireUser } from '@/lib/session';
import { AppHeader } from '@/components/AppHeader';
import { BottomNav } from '@/components/BottomNav';
import { MatchesList } from '@/components/MatchesList';

export const dynamic = 'force-dynamic';

export default async function MatchesPage() {
  const me = await requireUser();

  const matches = await prisma.match.findMany({
    where: { OR: [{ userAId: me.id }, { userBId: me.id }] },
    orderBy: { createdAt: 'desc' },
    include: {
      userA: { include: { photos: { orderBy: { order: 'asc' }, take: 1 } } },
      userB: { include: { photos: { orderBy: { order: 'asc' }, take: 1 } } },
      messages: { orderBy: { createdAt: 'desc' }, take: 1 },
    },
  });

  const items = matches.map((m) => {
    const partner = m.userAId === me.id ? m.userB : m.userA;
    return {
      id: m.id,
      partner: {
        id: partner.id,
        name: partner.name,
        age: partner.age,
        canton: partner.canton,
        photo: partner.photos[0]?.url ?? null,
      },
      lastMessage: m.messages[0]
        ? { body: m.messages[0].body, senderId: m.messages[0].senderId }
        : null,
    };
  });

  return (
    <>
      <AppHeader />
      <main className="flex-1 px-5 py-4">
        <h2 className="mb-4 font-display text-2xl font-bold">
          <Link href="/swipe" className="hover:underline">
            Shqip Match
          </Link>
          {' — '}
          <span>Matches</span>
        </h2>
        <MatchesList items={items} meId={me.id} />
      </main>
      <BottomNav />
    </>
  );
}
