import { Permission } from "@app/interfaces/permissions.enum";
import { Role } from "@app/interfaces/roles.enum";
import { PrismaClient } from "../../prisma/generated/client";

const prisma = new PrismaClient();

export async function seed() {
    console.log('Start seeding...');

    // 1. Create all permissions from enum
    const permissions = await Promise.all(
        Object.values(Permission).map((permission) =>
            prisma.permission.upsert({
                where: { name: permission },
                update: {},
                create: { name: permission },
            })
        )
    );

    // 2. Creating
    const adminRole = await prisma.role.upsert({
        where: { name: Role.ADMIN },
        update: {},
        create: { name: Role.ADMIN },
    });

    const userRole = await prisma.role.upsert({
        where: { name: Role.USER },
        update: {},
        create: { name: Role.USER },
    });

    // 3. Assign permissions to roles
    // Admin gets all permissions
    await prisma.role.update({
        where: { id: adminRole.id },
        data: {
            permissions: {
                connect: permissions.map(p => ({ id: p.id })),
            },
        },
    });
    console.log('Admin permissions assigned.');

    // User gets basic permissions
    await prisma.role.update({
        where: { id: userRole.id },
        data: {
            permissions: {
                connect: [
                    { name: Permission.ACCESS_AI_ANALYSIS },
                ],
            },
        },
    });
    console.log('User permissions assigned.');

    console.log('Seeding finished 🌱');
}