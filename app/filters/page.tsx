import { prisma } from '@/lib/db';
import { requireUser } from '@/lib/session';
import { csvToArray } from '@/lib/constants';
import { AppHeader } from '@/components/AppHeader';
import { BottomNav } from '@/components/BottomNav';
import { FilterPanel } from '@/components/FilterPanel';

export const dynamic = 'force-dynamic';

export default async function FiltersPage() {
  const me = await requireUser();
  let filter = await prisma.filter.findUnique({ where: { userId: me.id } });
  if (!filter) filter = await prisma.filter.create({ data: { userId: me.id } });

  return (
    <>
      <AppHeader />
      <FilterPanel
        initial={{
          minAge: filter.minAge,
          maxAge: filter.maxAge,
          cantons: csvToArray(filter.cantons),
          originRegions: csvToArray(filter.originRegions),
          dialects: csvToArray(filter.dialects),
          religions: csvToArray(filter.religions),
        }}
      />
      <BottomNav />
    </>
  );
}
