import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getCurrentUserId } from '@/lib/session';

export async function GET() {
  const me = getCurrentUserId();
  if (!me) return NextResponse.json({ error: 'not authenticated' }, { status: 401 });

  const matches = await prisma.match.findMany({
    where: { OR: [{ userAId: me }, { userBId: me }] },
    orderBy: { createdAt: 'desc' },
    include: {
      userA: { include: { photos: { orderBy: { order: 'asc' }, take: 1 } } },
      userB: { include: { photos: { orderBy: { order: 'asc' }, take: 1 } } },
      messages: { orderBy: { createdAt: 'desc' }, take: 1 },
    },
  });

  const result = matches.map((m) => {
    const partner = m.userAId === me ? m.userB : m.userA;
    const lastMessage = m.messages[0] ?? null;
    return {
      id: m.id,
      createdAt: m.createdAt,
      partner: {
        id: partner.id,
        name: partner.name,
        age: partner.age,
        canton: partner.canton,
        photo: partner.photos[0]?.url ?? null,
      },
      lastMessage,
    };
  });

  return NextResponse.json({ matches: result });
}
