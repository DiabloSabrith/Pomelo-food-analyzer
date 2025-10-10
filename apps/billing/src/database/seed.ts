import { PrismaClient } from "../../prisma/generated/client";

const prisma = new PrismaClient();

export async function seed() {
    // console.log('Start seeding...');

    // const adminRole = await prisma.role.upsert({
    //     where: { name: Roles.ADMIN },
    //     update: {},
    //     create: { name: Roles.ADMIN },
    // });

    // console.log('Seeding finished 🌱');
}