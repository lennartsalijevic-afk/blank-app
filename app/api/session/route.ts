import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { clearCurrentUserCookie, setCurrentUserCookie } from '@/lib/session';

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const userId = typeof body.userId === 'string' ? body.userId : '';
  if (!userId) return NextResponse.json({ error: 'userId required' }, { status: 400 });

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) return NextResponse.json({ error: 'user not found' }, { status: 404 });

  setCurrentUserCookie(userId);
  return NextResponse.json({ ok: true });
}

export async function DELETE() {
  clearCurrentUserCookie();
  return NextResponse.json({ ok: true });
}
