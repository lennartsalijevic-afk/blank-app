import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET() {
  const users = await prisma.user.findMany({
    orderBy: { createdAt: 'asc' },
    take: 24,
    include: { photos: { orderBy: { order: 'asc' }, take: 1 } },
  });
  return NextResponse.json({
    users: users.map((u) => ({
      id: u.id,
      name: u.name,
      age: u.age,
      canton: u.canton,
      photo: u.photos[0]?.url ?? null,
    })),
  });
}
