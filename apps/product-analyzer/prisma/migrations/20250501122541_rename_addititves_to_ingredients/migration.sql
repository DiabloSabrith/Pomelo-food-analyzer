/*
  Warnings:

  - You are about to drop the `Additive` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "Additive";

-- CreateTable
CREATE TABLE "Ingredient" (
    "id" SERIAL NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "synonyms" TEXT[],
    "danger" INTEGER NOT NULL,
    "origins" TEXT[],
    "categories" TEXT[],
    "description" TEXT NOT NULL,
    "health_harm" TEXT NOT NULL,
    "health_benefit" TEXT NOT NULL,
    "usage" TEXT NOT NULL,
    "legislation" TEXT,
    "reference_url" TEXT NOT NULL,

    CONSTRAINT "Ingredient_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Ingredient_code_key" ON "Ingredient"("code");
