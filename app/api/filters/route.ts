import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getCurrentUserId } from '@/lib/session';
import { CANTONS, DIALECTS, REGIONS, RELIGIONS, arrayToCsv, csvToArray } from '@/lib/constants';

export async function GET() {
  const me = getCurrentUserId();
  if (!me) return NextResponse.json({ error: 'not authenticated' }, { status: 401 });

  let filter = await prisma.filter.findUnique({ where: { userId: me } });
  if (!filter) filter = await prisma.filter.create({ data: { userId: me } });

  return NextResponse.json({
    minAge: filter.minAge,
    maxAge: filter.maxAge,
    cantons: csvToArray(filter.cantons),
    originRegions: csvToArray(filter.originRegions),
    dialects: csvToArray(filter.dialects),
    religions: csvToArray(filter.religions),
  });
}

export async function PUT(req: Request) {
  const me = getCurrentUserId();
  if (!me) return NextResponse.json({ error: 'not authenticated' }, { status: 401 });

  const body = await req.json().catch(() => ({} as any));
  const minAge = clamp(Number(body.minAge ?? 18), 18, 100);
  const maxAge = clamp(Number(body.maxAge ?? 60), minAge, 100);

  const cantons = arrayToCsv(
    Array.isArray(body.cantons) ? body.cantons.filter((c: string) => CANTONS.includes(c as any)) : []
  );
  const originRegions = arrayToCsv(
    Array.isArray(body.originRegions)
      ? body.originRegions.filter((c: string) => REGIONS.includes(c as any))
      : []
  );
  const dialects = arrayToCsv(
    Array.isArray(body.dialects) ? body.dialects.filter((c: string) => DIALECTS.includes(c as any)) : []
  );
  const religions = arrayToCsv(
    Array.isArray(body.religions)
      ? body.religions.filter((c: string) => RELIGIONS.includes(c as any))
      : []
  );

  await prisma.filter.upsert({
    where: { userId: me },
    create: { userId: me, minAge, maxAge, cantons, originRegions, dialects, religions },
    update: { minAge, maxAge, cantons, originRegions, dialects, religions },
  });

  return NextResponse.json({ ok: true });
}

function clamp(n: number, lo: number, hi: number): number {
  if (!Number.isFinite(n)) return lo;
  return Math.min(Math.max(n, lo), hi);
}
