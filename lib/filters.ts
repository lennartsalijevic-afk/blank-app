import type { Prisma } from '@prisma/client';
import { csvToArray } from './constants';

type FilterRow = {
  minAge: number;
  maxAge: number;
  cantons: string;
  originRegions: string;
  dialects: string;
  religions: string;
};

type Me = {
  id: string;
  gender: string;
  seekingGender: string;
};

export function buildCandidateWhere(
  me: Me,
  filter: FilterRow | null,
  excludeIds: string[]
): Prisma.UserWhereInput {
  const where: Prisma.UserWhereInput = {
    id: { notIn: [me.id, ...excludeIds] },
  };

  if (me.seekingGender !== 'any') {
    where.gender = me.seekingGender;
  }

  // Reciprocal filter: the other user should also be open to my gender
  where.OR = [{ seekingGender: 'any' }, { seekingGender: me.gender }];

  if (filter) {
    where.age = { gte: filter.minAge, lte: filter.maxAge };

    const cantons = csvToArray(filter.cantons);
    if (cantons.length) where.canton = { in: cantons };

    const regions = csvToArray(filter.originRegions);
    if (regions.length) where.originRegion = { in: regions };

    const dialects = csvToArray(filter.dialects);
    if (dialects.length) where.dialect = { in: dialects };

    const religions = csvToArray(filter.religions);
    if (religions.length) where.religion = { in: religions };
  }

  return where;
}
