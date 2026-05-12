import { notFound } from 'next/navigation';
import { prisma } from '@/lib/db';
import { requireUser } from '@/lib/session';
import { BottomNav } from '@/components/BottomNav';
import { ChatView } from '@/components/ChatView';

export const dynamic = 'force-dynamic';

export default async function ChatPage({ params }: { params: { matchId: string } }) {
  const me = await requireUser();
  const match = await prisma.match.findUnique({
    where: { id: params.matchId },
    include: {
      userA: { include: { photos: { orderBy: { order: 'asc' }, take: 1 } } },
      userB: { include: { photos: { orderBy: { order: 'asc' }, take: 1 } } },
      messages: { orderBy: { createdAt: 'asc' } },
    },
  });

  if (!match || (match.userAId !== me.id && match.userBId !== me.id)) notFound();

  const partner = match.userAId === me.id ? match.userB : match.userA;

  return (
    <>
      <ChatView
        matchId={match.id}
        meId={me.id}
        partner={{
          id: partner.id,
          name: partner.name,
          age: partner.age,
          canton: partner.canton,
          photo: partner.photos[0]?.url ?? null,
        }}
        initialMessages={match.messages.map((m) => ({
          id: m.id,
          senderId: m.senderId,
          body: m.body,
          createdAt: m.createdAt.toISOString(),
        }))}
      />
      <BottomNav />
    </>
  );
}
