import fs from 'fs';
import path from 'path';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function seed() {
  try {
    const logger = { info: console.log };

    logger.info('Seeder: waking up...');

    logger.info('Seeder: truncating all tables and content...');

    const tablenames = await prisma.$queryRaw<Array<{ tablename: string }>>`SELECT tablename FROM pg_tables WHERE schemaname='public'`;
    const tables = tablenames
      .map(({ tablename }) => tablename)
      .filter(name => name !== '_prisma_migrations')
      .map(name => `"public"."${name}"`)
      .join(', ');

    logger.info(`Seeder: truncating tables list: ${tables}`);
    await prisma.$executeRawUnsafe(`TRUNCATE TABLE ${tables} RESTART IDENTITY CASCADE;`);

    logger.info('Seeder: seeding data now....');

    // Files to ignore
    const blacklisted: string[] = ['index.ts'];

    // Read all files in current directory
    const files = fs.readdirSync(__dirname);

    for (const file of files) {
      if (blacklisted.includes(file)) continue;
      logger.info(`Seeder: seeding ${file} now....`);
      const module = await import(path.join(__dirname, file));
      await module.default(prisma);
    }

    prisma.$disconnect().then(() => logger.info('Prisma disconnected!'));

    // Your seeding logic here
  } catch (error) {
    console.error('Error seeding data:', error);
  }
}

seed();
