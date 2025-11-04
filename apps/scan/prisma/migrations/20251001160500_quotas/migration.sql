/*
  Warnings:

  - You are about to drop the `GuestScanCounter` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "GuestScanCounter";

-- CreateTable
CREATE TABLE "quotas" (
    "id" TEXT NOT NULL,
    "user_id" TEXT,
    "guest_id" TEXT,
    "balance" INTEGER NOT NULL DEFAULT 0,
    "daily_refill" INTEGER NOT NULL DEFAULT 0,
    "ai_analysis_available" BOOLEAN NOT NULL DEFAULT false,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "quotas_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "quotas_user_id_key" ON "quotas"("user_id");

-- CreateIndex
CREATE UNIQUE INDEX "quotas_guest_id_key" ON "quotas"("guest_id");

-- CreateIndex
CREATE INDEX "quotas_user_id_idx" ON "quotas"("user_id");

-- CreateIndex
CREATE INDEX "quotas_guest_id_idx" ON "quotas"("guest_id");
