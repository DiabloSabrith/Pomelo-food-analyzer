/*
  Warnings:

  - The primary key for the `GuestScanCounter` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `GuestScanCounter` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "GuestScanCounter" DROP CONSTRAINT "GuestScanCounter_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "GuestScanCounter_pkey" PRIMARY KEY ("id");
