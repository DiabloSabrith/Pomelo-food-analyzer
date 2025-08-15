import { PrismaClient } from "../../prisma/generated/client";
import ingredients from './other_ingredients.json';
import parsedAdditives from './parsed_additives.json';

const prisma = new PrismaClient();

export async function seed() {
    console.log('Start seeding...');
    
    const result = await prisma.ingredient.createMany({
        skipDuplicates: true,
        data          : [
            ...parsedAdditives,
            ...ingredients
        ].map((additiveItem) => {
            const additive = additiveItem.data;
            return {
                code         : additive.code,
                name         : additive.name,
                synonyms     : additive.synonyms.split(', '),
                danger       : +additive.danger,
                origins      : additive.origin,
                categories   : additive.categories,
                description  : additive.description,
                healthHarm   : additive.health_harm,
                healthBenefit: additive.health_benefit,
                usage        : additive.usage,
                legislation  : additive.legislation,
                referenceUrl : additiveItem.reference_url,
            }
        })
    });

    console.log('Seeding finished 🌱');
}