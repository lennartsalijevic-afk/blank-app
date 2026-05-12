import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getCurrentUserId, setCurrentUserCookie } from '@/lib/session';
import { buildCandidateWhere } from '@/lib/filters';
import { arrayToCsv, CANTONS, DIALECTS, GENDERS, REGIONS, RELIGIONS, SEEKING } from '@/lib/constants';

export async function GET(req: Request) {
  const id = getCurrentUserId();
  if (!id) return NextResponse.json({ error: 'not authenticated' }, { status: 401 });

  const url = new URL(req.url);
  const limit = Math.min(parseInt(url.searchParams.get('limit') ?? '10', 10) || 10, 30);

  const me = await prisma.user.findUnique({
    where: { id },
    include: { filter: true },
  });
  if (!me) return NextResponse.json({ error: 'user not found' }, { status: 404 });

  const swipes = await prisma.swipe.findMany({
    where: { swiperId: id },
    select: { targetId: true },
  });
  const excluded = swipes.map((s) => s.targetId);

  const where = buildCandidateWhere(me, me.filter, excluded);

  const candidates = await prisma.user.findMany({
    where,
    take: limit,
    orderBy: { createdAt: 'desc' },
    include: { photos: { orderBy: { order: 'asc' } } },
  });

  return NextResponse.json({ candidates });
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({} as any));

  const name = String(body.name ?? '').trim();
  const age = Number(body.age);
  const gender = String(body.gender ?? '');
  const seekingGender = String(body.seekingGender ?? '');
  const canton = String(body.canton ?? '');
  const originRegion = String(body.originRegion ?? '');

  if (!name || !Number.isFinite(age) || age < 18 || age > 100) {
    return NextResponse.json({ error: 'invalid name or age' }, { status: 400 });
  }
  if (!GENDERS.includes(gender as any) || !SEEKING.includes(seekingGender as any)) {
    return NextResponse.json({ error: 'invalid gender/seeking' }, { status: 400 });
  }
  if (!CANTONS.includes(canton as any)) {
    return NextResponse.json({ error: 'invalid canton' }, { status: 400 });
  }
  if (!REGIONS.includes(originRegion as any)) {
    return NextResponse.json({ error: 'invalid origin' }, { status: 400 });
  }

  const dialect = body.dialect && DIALECTS.includes(body.dialect) ? body.dialect : null;
  const religion = body.religion && RELIGIONS.includes(body.religion) ? body.religion : null;
  const city = body.city ? String(body.city).slice(0, 80) : null;
  const bio = body.bio ? String(body.bio).slice(0, 500) : null;
  const languages = Array.isArray(body.languages) ? arrayToCsv(body.languages) : 'sq,de';
  const locale = body.locale === 'sq' ? 'sq' : 'de';
  const photoUrls: string[] = Array.isArray(body.photos)
    ? body.photos.filter((u: unknown) => typeof u === 'string' && u.startsWith('http')).slice(0, 6)
    : [];

  const user = await prisma.user.create({
    data: {
      name,
      age,
      gender,
      seekingGender,
      bio,
      canton,
      city,
      originRegion,
      dialect,
      religion,
      languages,
      locale,
      photos: { create: photoUrls.map((url, i) => ({ url, order: i })) },
      filter: { create: {} },
    },
  });

  setCurrentUserCookie(user.id);
  return NextResponse.json({ ok: true, userId: user.id });
}
