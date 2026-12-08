/**
 * Seeds the three featured testimonials into the Review table.
 * Fixed ids keep server data in sync with the client-side fallback list.
 * Run: bun prisma/seed-reviews.ts
 */
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

const DAY = 86_400_000;

const SEED = [
  {
    id: "seed-eranga",
    name: "Eranga De Silva",
    role: "Sinhala Teacher",
    rating: 4.6,
    text: "My Sinhala class posters finally look the way our language deserves — clean, proud and impossible to ignore. Parents screenshot them and ask who designed them.",
    tools: "adobephotoshop,adobeillustrator,adobepremierepro,capcut",
    featured: true,
    createdAt: new Date(Date.now() - 26 * DAY),
  },
  {
    id: "seed-dhanushka",
    name: "Dhanushka Herath",
    role: "Com.Maths Teacher & Lecturer",
    rating: 4.8,
    text: "The seminar campaign he built for my Combined Maths class filled every seat. The motion intro alone makes students sit up before I say a single word.",
    tools: "adobeaftereffects,adobepremierepro,adobephotoshop,adobeillustrator",
    featured: true,
    createdAt: new Date(Date.now() - 18 * DAY),
  },
  {
    id: "seed-disna",
    name: "Disna Karunarathna",
    role: "Maths Teacher",
    rating: 4.7,
    text: "I send him one rough idea on WhatsApp and get back a poster that looks like it belongs on a billboard. Fast, tidy, and always on deadline.",
    tools: "adobephotoshop,adobeillustrator,adobeaftereffects,figma",
    featured: true,
    createdAt: new Date(Date.now() - 9 * DAY),
  },
];

async function main() {
  await db.review.deleteMany({ where: { featured: true } });
  for (const r of SEED) {
    await db.review.create({ data: r });
  }
  console.log(`Seeded ${SEED.length} featured reviews.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
