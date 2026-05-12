import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getCurrentUserId } from '@/lib/session';

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const me = getCurrentUserId();
  if (!me) return NextResponse.json({ error: 'not authenticated' }, { status: 401 });

  const match = await prisma.match.findUnique({
    where: { id: params.id },
    include: {
      userA: { include: { photos: { orderBy: { order: 'asc' } } } },
      userB: { include: { photos: { orderBy: { order: 'asc' } } } },
    },
  });
  if (!match || (match.userAId !== me && match.userBId !== me)) {
    return NextResponse.json({ error: 'not found' }, { status: 404 });
  }

  const partner = match.userAId === me ? match.userB : match.userA;
  return NextResponse.json({
    id: match.id,
    createdAt: match.createdAt,
    partner,
  });
}
