/*
  Warnings:

  - You are about to drop the `quotas` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "quotas";

-- CreateTable
CREATE TABLE "Quota" (
    "id" TEXT NOT NULL,
    "user_id" TEXT,
    "guest_id" TEXT,
    "balance" INTEGER NOT NULL DEFAULT 0,
    "daily_refill" INTEGER NOT NULL DEFAULT 0,
    "ai_analysis_available" BOOLEAN NOT NULL DEFAULT false,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Quota_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Quota_user_id_key" ON "Quota"("user_id");

-- CreateIndex
CREATE UNIQUE INDEX "Quota_guest_id_key" ON "Quota"("guest_id");

-- CreateIndex
CREATE INDEX "Quota_user_id_idx" ON "Quota"("user_id");

-- CreateIndex
CREATE INDEX "Quota_guest_id_idx" ON "Quota"("guest_id");
