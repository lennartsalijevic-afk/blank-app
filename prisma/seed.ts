import { PrismaClient } from '@prisma/client';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

// Manually parse .env so `tsx prisma/seed.ts` works without dotenv dependency.
if (!process.env.DATABASE_URL) {
  try {
    const envPath = resolve(process.cwd(), '.env');
    const content = readFileSync(envPath, 'utf8');
    for (const line of content.split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*"?([^"]*)"?\s*$/i);
      if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
    }
  } catch {
    // .env optional
  }
}

const prisma = new PrismaClient();

type SeedUser = {
  name: string;
  age: number;
  gender: 'm' | 'f';
  seekingGender: 'm' | 'f' | 'any';
  bio: string;
  canton: string;
  city: string;
  originRegion: 'kosovo' | 'albania' | 'north_macedonia' | 'montenegro' | 'south_serbia';
  dialect: 'gheg' | 'tosk' | 'mixed';
  religion: 'muslim' | 'catholic' | 'orthodox' | 'bektashi' | 'none' | 'other';
  languages: string;
  photos: string[];
};

const USERS: SeedUser[] = [
  {
    name: 'Arben',
    age: 28,
    gender: 'm',
    seekingGender: 'f',
    bio: 'Software-Ingenieur in Zürich. Liebe Berge, Burek und gute Gespräche. Mirëdita! 🦅',
    canton: 'ZH',
    city: 'Zürich',
    originRegion: 'kosovo',
    dialect: 'gheg',
    religion: 'muslim',
    languages: 'sq,de,en',
    photos: [
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900&q=80',
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=900&q=80',
    ],
  },
  {
    name: 'Blerta',
    age: 26,
    gender: 'f',
    seekingGender: 'm',
    bio: 'Designerin aus Bern. Tirana im Herzen, Alpen vor der Tür. Kafe me qumësht?',
    canton: 'BE',
    city: 'Bern',
    originRegion: 'albania',
    dialect: 'tosk',
    religion: 'none',
    languages: 'sq,de,en,it',
    photos: [
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=900&q=80',
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=900&q=80',
    ],
  },
  {
    name: 'Driton',
    age: 32,
    gender: 'm',
    seekingGender: 'f',
    bio: 'Architekt, Vater, Genussmensch. Wochenende = Familie + Wanderung am Vierwaldstättersee.',
    canton: 'LU',
    city: 'Luzern',
    originRegion: 'kosovo',
    dialect: 'gheg',
    religion: 'muslim',
    languages: 'sq,de',
    photos: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&q=80',
      'https://images.unsplash.com/photo-1463453091185-61582044d556?w=900&q=80',
    ],
  },
  {
    name: 'Elira',
    age: 24,
    gender: 'f',
    seekingGender: 'm',
    bio: 'Krankenschwester aus St. Gallen. Liebe Bücher, Schokolade und Sonntagsessen mit der Familie.',
    canton: 'SG',
    city: 'St. Gallen',
    originRegion: 'north_macedonia',
    dialect: 'gheg',
    religion: 'catholic',
    languages: 'sq,de,en',
    photos: [
      'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=900&q=80',
      'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=900&q=80',
    ],
  },
  {
    name: 'Fatmir',
    age: 30,
    gender: 'm',
    seekingGender: 'f',
    bio: 'Elektroinstallateur aus Aarau. Auf der Suche nach jemandem für lange Spaziergänge und gute Musik.',
    canton: 'AG',
    city: 'Aarau',
    originRegion: 'kosovo',
    dialect: 'gheg',
    religion: 'muslim',
    languages: 'sq,de',
    photos: [
      'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=900&q=80',
      'https://images.unsplash.com/photo-1542178243-bc20204b769f?w=900&q=80',
    ],
  },
  {
    name: 'Gentiana',
    age: 27,
    gender: 'f',
    seekingGender: 'm',
    bio: 'Yogalehrerin, Tee-Liebhaberin und manchmal Köchin. Tosk pride. ✨',
    canton: 'ZH',
    city: 'Winterthur',
    originRegion: 'albania',
    dialect: 'tosk',
    religion: 'orthodox',
    languages: 'sq,de,en,fr',
    photos: [
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=900&q=80',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=900&q=80',
    ],
  },
  {
    name: 'Hekuran',
    age: 35,
    gender: 'm',
    seekingGender: 'f',
    bio: 'Restaurantbesitzer in Basel. Wenn dir Pite gefällt, hast du mein Herz schon halb erobert.',
    canton: 'BS',
    city: 'Basel',
    originRegion: 'montenegro',
    dialect: 'gheg',
    religion: 'muslim',
    languages: 'sq,de,en',
    photos: [
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=900&q=80',
      'https://images.unsplash.com/photo-1521119989659-a83eee488004?w=900&q=80',
    ],
  },
  {
    name: 'Iliriana',
    age: 23,
    gender: 'f',
    seekingGender: 'm',
    bio: "Studentin in Genf. Frankophon, italophil, shqiptare. Café et soleil, s'il vous plaît.",
    canton: 'GE',
    city: 'Genève',
    originRegion: 'albania',
    dialect: 'tosk',
    religion: 'none',
    languages: 'sq,fr,en,it',
    photos: [
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900&q=80',
      'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=900&q=80',
    ],
  },
  {
    name: 'Jeton',
    age: 29,
    gender: 'm',
    seekingGender: 'f',
    bio: 'Personal Trainer in Lausanne. Disziplin im Gym, Humor im Leben.',
    canton: 'VD',
    city: 'Lausanne',
    originRegion: 'kosovo',
    dialect: 'gheg',
    religion: 'bektashi',
    languages: 'sq,fr,de,en',
    photos: [
      'https://images.unsplash.com/photo-1496346236646-50e985b31ea5?w=900&q=80',
      'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=900&q=80',
    ],
  },
  {
    name: 'Kaltrina',
    age: 25,
    gender: 'f',
    seekingGender: 'm',
    bio: 'Lehrerin in Lugano. Tessin-Sonne und albanische Wärme — beste Mischung.',
    canton: 'TI',
    city: 'Lugano',
    originRegion: 'north_macedonia',
    dialect: 'gheg',
    religion: 'muslim',
    languages: 'sq,it,de,en',
    photos: [
      'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=900&q=80',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900&q=80',
    ],
  },
  {
    name: 'Liridon',
    age: 31,
    gender: 'm',
    seekingGender: 'f',
    bio: 'Buchhalter in Zug, am Wochenende Bergsteiger. Auf der Suche nach einer Partnerin für echte Abenteuer.',
    canton: 'ZG',
    city: 'Zug',
    originRegion: 'kosovo',
    dialect: 'gheg',
    religion: 'muslim',
    languages: 'sq,de,en',
    photos: [
      'https://images.unsplash.com/photo-1463453091185-61582044d556?w=900&q=80',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900&q=80',
    ],
  },
  {
    name: 'Majlinda',
    age: 28,
    gender: 'f',
    seekingGender: 'm',
    bio: 'Journalistin in Frauenfeld. Schreibe über Diaspora, koche traditionell, träume modern.',
    canton: 'TG',
    city: 'Frauenfeld',
    originRegion: 'albania',
    dialect: 'tosk',
    religion: 'catholic',
    languages: 'sq,de,en',
    photos: [
      'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=900&q=80',
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=900&q=80',
    ],
  },
  {
    name: 'Naim',
    age: 33,
    gender: 'm',
    seekingGender: 'f',
    bio: 'Mechaniker aus Liestal. Bodenständig, treu, kein Drama. Familie zuerst.',
    canton: 'BL',
    city: 'Liestal',
    originRegion: 'south_serbia',
    dialect: 'gheg',
    religion: 'muslim',
    languages: 'sq,de',
    photos: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&q=80',
      'https://images.unsplash.com/photo-1542178243-bc20204b769f?w=900&q=80',
    ],
  },
  {
    name: 'Olta',
    age: 26,
    gender: 'f',
    seekingGender: 'm',
    bio: 'Ärztin in Chur. Berge, Bücher, Bujrum.',
    canton: 'GR',
    city: 'Chur',
    originRegion: 'albania',
    dialect: 'tosk',
    religion: 'none',
    languages: 'sq,de,en,it',
    photos: [
      'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=900&q=80',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900&q=80',
    ],
  },
  {
    name: 'Petrit',
    age: 27,
    gender: 'm',
    seekingGender: 'f',
    bio: 'Webentwickler aus Solothurn. Code, Kaffee, Klettern. In dieser Reihenfolge.',
    canton: 'SO',
    city: 'Solothurn',
    originRegion: 'kosovo',
    dialect: 'gheg',
    religion: 'muslim',
    languages: 'sq,de,en',
    photos: [
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=900&q=80',
      'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=900&q=80',
    ],
  },
  {
    name: 'Qendresa',
    age: 24,
    gender: 'f',
    seekingGender: 'm',
    bio: 'Soziologie-Studentin in Neuenburg. Ich liebe Sprachen, Tanzen und ehrliche Menschen.',
    canton: 'NE',
    city: 'Neuchâtel',
    originRegion: 'kosovo',
    dialect: 'gheg',
    religion: 'muslim',
    languages: 'sq,fr,de,en',
    photos: [
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900&q=80',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=900&q=80',
    ],
  },
  {
    name: 'Rinor',
    age: 30,
    gender: 'm',
    seekingGender: 'f',
    bio: 'Polizist in Schwyz. Verlässlich wie ein Schweizer Uhrwerk, herzlich wie ein albanisches Zuhause.',
    canton: 'SZ',
    city: 'Schwyz',
    originRegion: 'north_macedonia',
    dialect: 'gheg',
    religion: 'catholic',
    languages: 'sq,de',
    photos: [
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=900&q=80',
      'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=900&q=80',
    ],
  },
  {
    name: 'Shqipe',
    age: 29,
    gender: 'f',
    seekingGender: 'm',
    bio: 'Marketing-Managerin in Freiburg. Mein Name bedeutet "Adler" — und ich fliege hoch. 🦅',
    canton: 'FR',
    city: 'Fribourg',
    originRegion: 'albania',
    dialect: 'tosk',
    religion: 'none',
    languages: 'sq,fr,de,en',
    photos: [
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=900&q=80',
      'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=900&q=80',
    ],
  },
];

const DEMO_YOU: SeedUser = {
  name: 'Demo (Du)',
  age: 28,
  gender: 'm',
  seekingGender: 'f',
  bio: 'Demo-Nutzer zum Testen. Wechsle jederzeit zu einem anderen Profil über "Profil → Demo-User wechseln".',
  canton: 'ZH',
  city: 'Zürich',
  originRegion: 'kosovo',
  dialect: 'gheg',
  religion: 'none',
  languages: 'sq,de,en',
  photos: [
    'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=900&q=80',
  ],
};

async function main() {
  console.log('🌱 Resetting database …');
  await prisma.message.deleteMany();
  await prisma.match.deleteMany();
  await prisma.swipe.deleteMany();
  await prisma.photo.deleteMany();
  await prisma.filter.deleteMany();
  await prisma.user.deleteMany();

  console.log('🌱 Seeding demo user …');
  await prisma.user.create({
    data: {
      ...DEMO_YOU,
      photos: { create: DEMO_YOU.photos.map((url, i) => ({ url, order: i })) },
      filter: { create: {} },
    },
  });

  console.log(`🌱 Seeding ${USERS.length} albanian-swiss profiles …`);
  for (const u of USERS) {
    await prisma.user.create({
      data: {
        ...u,
        photos: { create: u.photos.map((url, i) => ({ url, order: i })) },
        filter: { create: {} },
      },
    });
  }

  console.log('✅ Seed complete.');
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
