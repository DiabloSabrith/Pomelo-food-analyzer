import { PrismaClient } from "../../prisma/generated/client";

const prisma = new PrismaClient();

export async function seed() {
    console.log('Start seeding...');

    const viewName = 'unknown_ingredients';

    console.log(`Creating or replacing view: ${viewName}...`);

    // CREATE OR REPLACE VIEW
    await prisma.$executeRawUnsafe(`
      CREATE OR REPLACE VIEW ${viewName} AS
      SELECT 
        LOWER(ingredient->>'name') as name_normalized,
        ingredient->>'name' as name_original,
        COUNT(*) as ingredient_count,
        COUNT(DISTINCT scan.id) as scan_count,
        MIN(scan.created_at) as first_seen,
        MAX(scan.created_at) as last_seen
      FROM 
        "Scan" scan,
        jsonb_array_elements(scan.analysis->'ingredients') as ingredient
      WHERE 
        scan.analysis IS NOT NULL
        AND (ingredient->>'danger')::int = -1
      GROUP BY 
        LOWER(ingredient->>'name'),
        ingredient->>'name'
      ORDER BY 
        ingredient_count DESC,
        last_seen DESC
    `);

    console.log(`View ${viewName} created/updated successfully`);

    console.log('Seeding finished 🌱');
}