/*
  Warnings:

  - You are about to drop the column `banIngredients` on the `Account` table. All the data in the column will be lost.
  - You are about to drop the column `banSugar` on the `Account` table. All the data in the column will be lost.
  - Made the column `providerId` on table `User` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Account" DROP COLUMN "banIngredients",
DROP COLUMN "banSugar",
ADD COLUMN     "bannedIngredients" TEXT[];

-- AlterTable
ALTER TABLE "User" ALTER COLUMN "providerId" SET NOT NULL;
