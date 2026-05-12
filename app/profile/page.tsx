import { prisma } from '@/lib/db';
import { requireUser } from '@/lib/session';
import { AppHeader } from '@/components/AppHeader';
import { BottomNav } from '@/components/BottomNav';
import { ProfileView } from '@/components/ProfileView';

export const dynamic = 'force-dynamic';

export default async function ProfilePage() {
  const me = await requireUser();
  const others = await prisma.user.findMany({
    where: { id: { not: me.id } },
    orderBy: { name: 'asc' },
    take: 30,
    include: { photos: { orderBy: { order: 'asc' }, take: 1 } },
  });

  return (
    <>
      <AppHeader />
      <ProfileView
        me={{
          id: me.id,
          name: me.name,
          age: me.age,
          canton: me.canton,
          city: me.city,
          bio: me.bio,
          originRegion: me.originRegion,
          dialect: me.dialect,
          religion: me.religion,
          photos: me.photos.map((p) => ({ url: p.url })),
        }}
        demoUsers={others.map((u) => ({
          id: u.id,
          name: u.name,
          age: u.age,
          canton: u.canton,
          photo: u.photos[0]?.url ?? null,
        }))}
      />
      <BottomNav />
    </>
  );
}
