/*
  Warnings:

  - You are about to drop the column `access_token_version` on the `User` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "User" DROP COLUMN "access_token_version",
ADD COLUMN     "token_version" INTEGER NOT NULL DEFAULT 0;
