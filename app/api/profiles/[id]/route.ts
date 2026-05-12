import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getCurrentUserId } from '@/lib/session';
import { CANTONS, DIALECTS, GENDERS, REGIONS, RELIGIONS, SEEKING, arrayToCsv } from '@/lib/constants';

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const user = await prisma.user.findUnique({
    where: { id: params.id },
    include: { photos: { orderBy: { order: 'asc' } } },
  });
  if (!user) return NextResponse.json({ error: 'not found' }, { status: 404 });
  return NextResponse.json({ user });
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const me = getCurrentUserId();
  if (!me || me !== params.id) {
    return NextResponse.json({ error: 'forbidden' }, { status: 403 });
  }

  const body = await req.json().catch(() => ({} as any));
  const data: Record<string, unknown> = {};

  if (typeof body.name === 'string' && body.name.trim()) data.name = body.name.trim();
  if (Number.isFinite(Number(body.age))) data.age = Number(body.age);
  if (GENDERS.includes(body.gender)) data.gender = body.gender;
  if (SEEKING.includes(body.seekingGender)) data.seekingGender = body.seekingGender;
  if (CANTONS.includes(body.canton)) data.canton = body.canton;
  if (REGIONS.includes(body.originRegion)) data.originRegion = body.originRegion;
  if (DIALECTS.includes(body.dialect) || body.dialect === null) data.dialect = body.dialect;
  if (RELIGIONS.includes(body.religion) || body.religion === null) data.religion = body.religion;
  if (typeof body.bio === 'string') data.bio = body.bio.slice(0, 500);
  if (typeof body.city === 'string') data.city = body.city.slice(0, 80);
  if (body.locale === 'de' || body.locale === 'sq') data.locale = body.locale;
  if (Array.isArray(body.languages)) data.languages = arrayToCsv(body.languages);

  await prisma.user.update({ where: { id: params.id }, data });

  if (Array.isArray(body.photos)) {
    const urls: string[] = body.photos.filter(
      (u: unknown) => typeof u === 'string' && u.startsWith('http')
    );
    await prisma.photo.deleteMany({ where: { userId: params.id } });
    if (urls.length) {
      await prisma.photo.createMany({
        data: urls.slice(0, 6).map((url, i) => ({ userId: params.id, url, order: i })),
      });
    }
  }

  return NextResponse.json({ ok: true });
}
