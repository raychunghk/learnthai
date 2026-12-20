import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    // Test Set
    const set = await prisma.set.findFirst({ select: { id: true, toneFocus: true } });
    console.log(set); // { id: 1, toneFocus: ["low", "rising"] }

    // Test Item
    const item = await prisma.item.findFirst({ select: { id: true, consonantClass: true, vowelLength: true, audioUrl: true, syllableType: true } });
    console.log(item); // { id: 1, consonantClass: null, vowelLength: "long", audioUrl: "https://example.com/audio/item_1.mp3", syllableType: null }

    // Test Example
    const example = await prisma.example.findFirst({ select: { id: true, audioUrl: true } });
    console.log(example); // { id: 1, audioUrl: "https://example.com/audio/example_1.mp3" }

    // Test User (create a user if none exists)
    const user = await prisma.user.create({
        data: { username: "testuser", email: "test@example.com" },
    });
    console.log(user);

    // Test QuizSession
    const quizSession = await prisma.quizSession.create({
        data: { userId: user.id, score: 5, total: 10 },
        select: { id: true, createdAt: true, updatedAt: true },
    });
    console.log(quizSession); // { id: 1, createdAt: "2025-03-19T...", updatedAt: "2025-03-19T..." }

    // Test QuizAnswer
    const quizAnswer = await prisma.quizAnswer.create({
        data: { quizSessionId: quizSession.id, itemId: 1, selectedTone: "mid", isCorrect: true },
        select: { id: true, selectedTone: true, isCorrect: true, createdAt: true },
    });
    console.log(quizAnswer); // { id: 1, selectedTone: "mid", isCorrect: true, createdAt: "2025-03-19T..." }
}

main()
    .catch(e => console.error(e))
    .finally(async () => await prisma.$disconnect());