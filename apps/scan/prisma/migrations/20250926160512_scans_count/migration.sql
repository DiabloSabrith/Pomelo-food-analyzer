/*
  Warnings:

  - You are about to drop the column `scan_count` on the `GuestScanCounter` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "GuestScanCounter" DROP COLUMN "scan_count",
ADD COLUMN     "scans_count" INTEGER NOT NULL DEFAULT 0;
