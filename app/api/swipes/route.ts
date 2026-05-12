import { NextResponse } from 'next/server';
import { getCurrentUserId } from '@/lib/session';
import { recordSwipe } from '@/lib/matching';
import { prisma } from '@/lib/db';

export async function POST(req: Request) {
  const me = getCurrentUserId();
  if (!me) return NextResponse.json({ error: 'not authenticated' }, { status: 401 });

  const body = await req.json().catch(() => ({} as any));
  const targetId = String(body.targetId ?? '');
  const liked = Boolean(body.liked);
  if (!targetId) return NextResponse.json({ error: 'targetId required' }, { status: 400 });

  const result = await recordSwipe(me, targetId, liked);

  if (result.match) {
    const partner = await prisma.user.findUnique({
      where: { id: result.match.partnerId },
      include: { photos: { orderBy: { order: 'asc' }, take: 1 } },
    });
    return NextResponse.json({ ok: true, match: { id: result.match.id, partner } });
  }

  return NextResponse.json({ ok: true, match: null });
}
