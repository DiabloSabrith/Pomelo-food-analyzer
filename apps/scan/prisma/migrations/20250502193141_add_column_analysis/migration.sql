/*
  Warnings:

  - Added the required column `analysis` to the `Scan` table without a default value. This is not possible if the table is not empty.
  - Added the required column `composition` to the `Scan` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Scan" ADD COLUMN     "analysis" JSONB NOT NULL,
ADD COLUMN     "composition" TEXT NOT NULL;
