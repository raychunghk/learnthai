-- AlterTable
ALTER TABLE "syllable" ADD COLUMN     "word_id" INTEGER;

-- CreateTable
CREATE TABLE "word" (
    "id" SERIAL NOT NULL,
    "symbol" TEXT NOT NULL,
    "meaning" TEXT NOT NULL,

    CONSTRAINT "word_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "syllable" ADD CONSTRAINT "syllable_word_id_fkey" FOREIGN KEY ("word_id") REFERENCES "word"("id") ON DELETE SET NULL ON UPDATE CASCADE;
