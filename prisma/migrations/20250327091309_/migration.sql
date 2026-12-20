-- CreateTable
CREATE TABLE "set" (
    "id" SERIAL NOT NULL,
    "label" TEXT NOT NULL,
    "category" TEXT,
    "description" TEXT,
    "difficulty" INTEGER,
    "tone_focus" TEXT[],

    CONSTRAINT "Set_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "item" (
    "id" SERIAL NOT NULL,
    "set_id" INTEGER NOT NULL,
    "symbol" TEXT NOT NULL,
    "pronunciation" TEXT NOT NULL,
    "meaning" TEXT NOT NULL,
    "mnemonic" TEXT NOT NULL,
    "emoji" TEXT,
    "ipa" TEXT NOT NULL,
    "audio_url" TEXT,
    "tone" TEXT NOT NULL,
    "consonant_class" TEXT,
    "vowel_length" TEXT,
    "frequency" INTEGER,
    "tags" TEXT[],
    "syllable_type" TEXT,

    CONSTRAINT "Item_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "example" (
    "id" SERIAL NOT NULL,
    "item_id" INTEGER NOT NULL,
    "thai" TEXT NOT NULL,
    "translation" TEXT NOT NULL,
    "emoji" TEXT,
    "audio_url" TEXT,
    "tone" TEXT,

    CONSTRAINT "Example_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "progress" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "item_id" INTEGER NOT NULL,
    "completed" BOOLEAN NOT NULL DEFAULT false,
    "tone" TEXT,

    CONSTRAINT "Progress_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "quiz_session" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "score" INTEGER NOT NULL DEFAULT 0,
    "total" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "QuizSession_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "quiz_answer" (
    "id" SERIAL NOT NULL,
    "quiz_session_id" INTEGER NOT NULL,
    "item_id" INTEGER NOT NULL,
    "selected_tone" TEXT NOT NULL,
    "is_correct" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "QuizAnswer_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "User" (
    "id" SERIAL NOT NULL,
    "username" TEXT NOT NULL,
    "email" TEXT,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tbl_user" (
    "id" INTEGER NOT NULL,
    "username" TEXT NOT NULL,
    "email" TEXT
);

-- CreateTable
CREATE TABLE "syllable" (
    "id" SERIAL NOT NULL,
    "symbol" TEXT NOT NULL,
    "initial_consonant" TEXT NOT NULL,
    "consonant_class" TEXT NOT NULL,
    "vowel" TEXT NOT NULL,
    "vowel_length" TEXT NOT NULL,
    "ending" TEXT,
    "ending_type" TEXT NOT NULL,
    "tone" TEXT NOT NULL,
    "audio_url" TEXT,
    "meaning" TEXT,
    "mnemonic" TEXT,
    "emoji" TEXT,

    CONSTRAINT "syllable_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Set_id_idx" ON "set"("id");

-- CreateIndex
CREATE INDEX "Item_id_idx" ON "item"("id");

-- CreateIndex
CREATE INDEX "Example_id_idx" ON "example"("id");

-- CreateIndex
CREATE INDEX "Progress_user_id_item_id_idx" ON "progress"("user_id", "item_id");

-- CreateIndex
CREATE INDEX "idx_progress_user_id_item_id" ON "progress"("user_id", "item_id");

-- CreateIndex
CREATE INDEX "QuizSession_user_id_idx" ON "quiz_session"("user_id");

-- CreateIndex
CREATE INDEX "idx_quiz_session_user_id" ON "quiz_session"("user_id");

-- CreateIndex
CREATE INDEX "QuizAnswer_quiz_session_id_item_id_idx" ON "quiz_answer"("quiz_session_id", "item_id");

-- CreateIndex
CREATE INDEX "idx_quiz_answer_quiz_session_id_item_id" ON "quiz_answer"("quiz_session_id", "item_id");

-- CreateIndex
CREATE UNIQUE INDEX "User_username_key" ON "User"("username");

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE INDEX "User_id_idx" ON "User"("id");

-- AddForeignKey
ALTER TABLE "item" ADD CONSTRAINT "Item_set_id_fkey" FOREIGN KEY ("set_id") REFERENCES "set"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "example" ADD CONSTRAINT "Example_item_id_fkey" FOREIGN KEY ("item_id") REFERENCES "item"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "progress" ADD CONSTRAINT "Progress_item_id_fkey" FOREIGN KEY ("item_id") REFERENCES "item"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "progress" ADD CONSTRAINT "Progress_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "quiz_session" ADD CONSTRAINT "QuizSession_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "quiz_answer" ADD CONSTRAINT "QuizAnswer_item_id_fkey" FOREIGN KEY ("item_id") REFERENCES "item"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "quiz_answer" ADD CONSTRAINT "QuizAnswer_quiz_session_id_fkey" FOREIGN KEY ("quiz_session_id") REFERENCES "quiz_session"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
