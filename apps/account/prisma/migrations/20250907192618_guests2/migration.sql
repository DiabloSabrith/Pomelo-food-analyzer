/*
  Warnings:

  - You are about to drop the column `finggerprint` on the `Guest` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Guest" DROP COLUMN "finggerprint",
ADD COLUMN     "fingerprint" TEXT;
