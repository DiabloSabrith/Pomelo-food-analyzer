-- AlterTable
ALTER TABLE "Scan" ADD COLUMN     "guest_id" TEXT,
ALTER COLUMN "user_id" DROP NOT NULL;

-- CreateTable
CREATE TABLE "GuestScanCounter" (
    "id" TEXT NOT NULL,
    "guest_id" TEXT NOT NULL,
    "scan_count" INTEGER NOT NULL DEFAULT 0,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "GuestScanCounter_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "GuestScanCounter_guest_id_key" ON "GuestScanCounter"("guest_id");
