import { prisma } from './db';

export function orderedPair(a: string, b: string): [string, string] {
  return a < b ? [a, b] : [b, a];
}

export async function recordSwipe(
  swiperId: string,
  targetId: string,
  liked: boolean
): Promise<{ ok: true; match: { id: string; partnerId: string } | null }> {
  if (swiperId === targetId) {
    return { ok: true, match: null };
  }

  await prisma.swipe.upsert({
    where: { swiperId_targetId: { swiperId, targetId } },
    create: { swiperId, targetId, liked },
    update: { liked },
  });

  if (!liked) return { ok: true, match: null };

  const reciprocal = await prisma.swipe.findUnique({
    where: { swiperId_targetId: { swiperId: targetId, targetId: swiperId } },
  });

  if (!reciprocal || !reciprocal.liked) {
    return { ok: true, match: null };
  }

  const [userAId, userBId] = orderedPair(swiperId, targetId);

  const match = await prisma.match.upsert({
    where: { userAId_userBId: { userAId, userBId } },
    create: { userAId, userBId },
    update: {},
  });

  return {
    ok: true,
    match: { id: match.id, partnerId: targetId },
  };
}
