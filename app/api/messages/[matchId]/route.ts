import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getCurrentUserId } from '@/lib/session';

async function assertParticipant(me: string, matchId: string) {
  const match = await prisma.match.findUnique({ where: { id: matchId } });
  if (!match) return null;
  if (match.userAId !== me && match.userBId !== me) return null;
  return match;
}

export async function GET(req: Request, { params }: { params: { matchId: string } }) {
  const me = getCurrentUserId();
  if (!me) return NextResponse.json({ error: 'not authenticated' }, { status: 401 });

  const match = await assertParticipant(me, params.matchId);
  if (!match) return NextResponse.json({ error: 'not found' }, { status: 404 });

  const url = new URL(req.url);
  const after = url.searchParams.get('after');
  const where: any = { matchId: params.matchId };
  if (after) {
    const d = new Date(after);
    if (!Number.isNaN(d.getTime())) where.createdAt = { gt: d };
  }

  const messages = await prisma.message.findMany({
    where,
    orderBy: { createdAt: 'asc' },
  });
  return NextResponse.json({ messages });
}

export async function POST(req: Request, { params }: { params: { matchId: string } }) {
  const me = getCurrentUserId();
  if (!me) return NextResponse.json({ error: 'not authenticated' }, { status: 401 });

  const match = await assertParticipant(me, params.matchId);
  if (!match) return NextResponse.json({ error: 'not found' }, { status: 404 });

  const body = await req.json().catch(() => ({} as any));
  const text = String(body.body ?? '').trim();
  if (!text) return NextResponse.json({ error: 'body required' }, { status: 400 });
  if (text.length > 1000) return NextResponse.json({ error: 'too long' }, { status: 400 });

  const message = await prisma.message.create({
    data: { matchId: params.matchId, senderId: me, body: text },
  });
  return NextResponse.json({ message });
}
