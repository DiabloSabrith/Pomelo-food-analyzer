-- AlterTable
ALTER TABLE "User" ADD COLUMN     "access_token_version" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "email_confirmed_at" TIMESTAMP(3);
