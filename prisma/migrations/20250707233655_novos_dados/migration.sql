-- AlterTable
ALTER TABLE "Person" ADD COLUMN     "armas" TEXT,
ADD COLUMN     "estilo_de_luta" TEXT,
ADD COLUMN     "habilidade" TEXT,
ADD COLUMN     "idade" INTEGER,
ADD COLUMN     "image2" TEXT NOT NULL DEFAULT 'default.jpg',
ADD COLUMN     "peso" DOUBLE PRECISION,
ADD COLUMN     "raca" TEXT,
ADD COLUMN     "sexo" TEXT;
