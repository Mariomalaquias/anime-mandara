/*
  Warnings:

  - Made the column `armas` on table `Person` required. This step will fail if there are existing NULL values in that column.
  - Made the column `estilo_de_luta` on table `Person` required. This step will fail if there are existing NULL values in that column.
  - Made the column `habilidade` on table `Person` required. This step will fail if there are existing NULL values in that column.
  - Made the column `idade` on table `Person` required. This step will fail if there are existing NULL values in that column.
  - Made the column `peso` on table `Person` required. This step will fail if there are existing NULL values in that column.
  - Made the column `raca` on table `Person` required. This step will fail if there are existing NULL values in that column.
  - Made the column `sexo` on table `Person` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Person" ALTER COLUMN "armas" SET NOT NULL,
ALTER COLUMN "estilo_de_luta" SET NOT NULL,
ALTER COLUMN "habilidade" SET NOT NULL,
ALTER COLUMN "idade" SET NOT NULL,
ALTER COLUMN "peso" SET NOT NULL,
ALTER COLUMN "raca" SET NOT NULL,
ALTER COLUMN "sexo" SET NOT NULL;
