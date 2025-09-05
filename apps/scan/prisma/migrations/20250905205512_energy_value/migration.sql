/*
  Warnings:

  - You are about to drop the column `ingredients` on the `Scan` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Scan" DROP COLUMN "ingredients",
ADD COLUMN     "energy_value" JSONB;
