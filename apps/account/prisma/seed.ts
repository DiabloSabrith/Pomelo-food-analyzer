import { PrismaClient } from "./generated/client";

const prisma = new PrismaClient();

async function main() {
    // Here you can seed database

    // const result = await prisma.user.createMany({
    //     skipDuplicates: true,
    //     data : []
    // });
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    })