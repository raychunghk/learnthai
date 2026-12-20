import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function seed() {
    // Clear tables
    await prisma.word.deleteMany();
    await prisma.category.deleteMany();
    await prisma.lesson.deleteMany();
    await prisma.syllable.deleteMany();

    // Add lessons
    await prisma.lesson.createMany({
        data: [
            { name: "Tone Basics", description: "Learn basic Thai tones without marks" },
            { name: "Consonant Classes", description: "Identify consonant classes" },
        ],
    });

    const lessons = await prisma.lesson.findMany({
        where: { name: { in: ["Tone Basics", "Consonant Classes"] } },
    });

    const toneBasics = lessons.find(lesson => lesson.name === "Tone Basics");
    const consonantClasses = lessons.find(lesson => lesson.name === "Consonant Classes");

    // Add categories (matching your provided category_id values)
    await prisma.category.createMany({
        data: [
            { id: 45, name: "Mid Tones", lessonId: toneBasics.id },
            { id: 46, name: "High Tones", lessonId: toneBasics.id },
            { id: 47, name: "Rising Tones", lessonId: toneBasics.id },
            { id: 48, name: "Mid Consonants", lessonId: consonantClasses.id },
            { id: 49, name: "High Consonants", lessonId: consonantClasses.id },
        ],
    });

    // Seed standalone syllables and link to words
    const syllableData = [
        { "id": 1, "symbol": "คา", "initial_consonant": "ค", "consonant_class": "low", "vowel": "า", "vowel_length": "long", "ending": null, "ending_type": "live", "tone": "mid", "audio_url": null, "meaning": "to trade", "mnemonic": "Like \"kha\" in \"Khan\"", "emoji": "🛒", "category_id": 45, "word_id": null },
        { "id": 2, "symbol": "งู", "initial_consonant": "ง", "consonant_class": "low", "vowel": "ู", "vowel_length": "long", "ending": null, "ending_type": "live", "tone": "mid", "audio_url": null, "meaning": "snake", "mnemonic": "Like \"ngoo\" in \"kangaroo\"", "emoji": "🐍", "category_id": 45, "word_id": null },
        { "id": 3, "symbol": "นาน", "initial_consonant": "น", "consonant_class": "low", "vowel": "า", "vowel_length": "long", "ending": "น", "ending_type": "live", "tone": "mid", "audio_url": null, "meaning": "long (time)", "mnemonic": "Like \"naan\" with a nasal", "emoji": "⏳", "category_id": 45, "word_id": null },
        { "id": 4, "symbol": "คัก", "initial_consonant": "ค", "consonant_class": "low", "vowel": "ะ", "vowel_length": "short", "ending": "ก", "ending_type": "dead", "tone": "high", "audio_url": null, "meaning": "tight", "mnemonic": "High tone, like a sharp \"kak\"", "emoji": "🪢", "category_id": 46, "word_id": null },
        { "id": 5, "symbol": "งุบ", "initial_consonant": "ง", "consonant_class": "low", "vowel": "ุ", "vowel_length": "short", "ending": "บ", "ending_type": "dead", "tone": "high", "audio_url": null, "meaning": "to peck", "mnemonic": "High tone, like a sharp \"ngup\"", "emoji": "🐦", "category_id": 46, "word_id": null },
        { "id": 6, "symbol": "ขา", "initial_consonant": "ข", "consonant_class": "high", "vowel": "า", "vowel_length": "long", "ending": null, "ending_type": "live", "tone": "rising", "audio_url": null, "meaning": "leg", "mnemonic": "Rising tone, like a question", "emoji": "🦵", "category_id": 47, "word_id": null },
        { "id": 7, "symbol": "ฉี", "initial_consonant": "ฉ", "consonant_class": "high", "vowel": "ี", "vowel_length": "long", "ending": null, "ending_type": "live", "tone": "rising", "audio_url": null, "meaning": "to tear", "mnemonic": "Rising tone, like a question", "emoji": "✂️", "category_id": 47, "word_id": null },
        { "id": 8, "symbol": "สาน", "initial_consonant": "ส", "consonant_class": "high", "vowel": "า", "vowel_length": "long", "ending": "น", "ending_type": "live", "tone": "rising", "audio_url": null, "meaning": "to weave", "mnemonic": "Rising tone, like a question", "emoji": "🧵", "category_id": 47, "word_id": null },
        { "id": 9, "symbol": "กา", "initial_consonant": "ก", "consonant_class": "mid", "vowel": "า", "vowel_length": "long", "ending": null, "ending_type": "live", "tone": "mid", "audio_url": null, "meaning": "chicken", "mnemonic": "Like \"ka\" in \"car\"", "emoji": "🐔", "category_id": 48, "word_id": null },
        { "id": 10, "symbol": "กัก", "initial_consonant": "ก", "consonant_class": "mid", "vowel": "ะ", "vowel_length": "short", "ending": "ก", "ending_type": "dead", "tone": "low", "audio_url": null, "meaning": "to detain", "mnemonic": "Like \"kak\" with a stop", "emoji": "🔗", "category_id": 48, "word_id": null },
        { "id": 11, "symbol": "จี", "initial_consonant": "จ", "consonant_class": "mid", "vowel": "ี", "vowel_length": "long", "ending": null, "ending_type": "live", "tone": "mid", "audio_url": null, "meaning": "to flirt", "mnemonic": "Like \"jee\" in \"jeep\"", "emoji": "😘", "category_id": 48, "word_id": null },
        { "id": 12, "symbol": "จิด", "initial_consonant": "จ", "consonant_class": "mid", "vowel": "ิ", "vowel_length": "short", "ending": "ด", "ending_type": "dead", "tone": "mid", "audio_url": null, "meaning": "to paint", "mnemonic": "Like \"jit\" with a stop", "emoji": "🎨", "category_id": 48, "word_id": null },
        { "id": 13, "symbol": "ดาน", "initial_consonant": "ด", "consonant_class": "mid", "vowel": "า", "vowel_length": "long", "ending": "น", "ending_type": "live", "tone": "mid", "audio_url": null, "meaning": "side", "mnemonic": "Like \"daan\" with a nasal", "emoji": "↔️", "category_id": 48, "word_id": null },
        { "id": 14, "symbol": "ขัก", "initial_consonant": "ข", "consonant_class": "high", "vowel": "ะ", "vowel_length": "short", "ending": "ก", "ending_type": "dead", "tone": "low", "audio_url": null, "meaning": "to scrape", "mnemonic": "Low tone, like a whisper", "emoji": "🧹", "category_id": 49, "word_id": null },
        { "id": 15, "symbol": "ฉิบ", "initial_consonant": "ฉ", "consonant_class": "high", "vowel": "ิ", "vowel_length": "short", "ending": "บ", "ending_type": "dead", "tone": "low", "audio_url": null, "meaning": "to ruin", "mnemonic": "Low tone, like a whisper", "emoji": "💥", "category_id": 49, "word_id": null },
        { "id": 19, "symbol": "ข้า", "initial_consonant": "ข", "consonant_class": "high", "vowel": "า", "vowel_length": "long", "ending": null, "ending_type": "live", "tone": "falling", "audio_url": null, "meaning": "servant, I", "mnemonic": "Falling tone, like a command", "emoji": "🙇", "category_id": 45, "word_id": null },
        { "id": 20, "symbol": "ม้า", "initial_consonant": "ม", "consonant_class": "low", "vowel": "า", "vowel_length": "long", "ending": null, "ending_type": "live", "tone": "high", "audio_url": null, "meaning": "horse", "mnemonic": "High tone, sharp like a neigh", "emoji": "🐎", "category_id": 45, "word_id": null },
        { "id": 21, "symbol": "จ้า", "initial_consonant": "จ", "consonant_class": "mid", "vowel": "า", "vowel_length": "long", "ending": null, "ending_type": "live", "tone": "falling", "audio_url": null, "meaning": "yes, dear (polite)", "mnemonic": "Falling tone, like a warm agreement", "emoji": "😊", "category_id": 45, "word_id": null },
        { "id": 22, "symbol": "ปัก", "initial_consonant": "ป", "consonant_class": "mid", "vowel": "ะ", "vowel_length": "short", "ending": "ก", "ending_type": "dead", "tone": "mid", "audio_url": null, "meaning": "to embroider", "mnemonic": "Low tone, soft like stitching", "emoji": "🪡", "category_id": 46, "word_id": null },
        { "id": 23, "symbol": "พาก", "initial_consonant": "พ", "consonant_class": "low", "vowel": "า", "vowel_length": "long", "ending": "ก", "ending_type": "dead", "tone": "falling", "audio_url": null, "meaning": "to guide", "mnemonic": "Falling tone, like a directive", "emoji": "🧭", "category_id": 46, "word_id": null },
        { "id": 24, "symbol": "สูง", "initial_consonant": "ส", "consonant_class": "high", "vowel": "ู", "vowel_length": "long", "ending": "ง", "ending_type": "live", "tone": "rising", "audio_url": null, "meaning": "high, tall", "mnemonic": "Rising tone, like climbing", "emoji": "🏔️", "category_id": 47, "word_id": null },
        { "id": 25, "symbol": "หยุด", "initial_consonant": "ห", "consonant_class": "high", "vowel": "ุ", "vowel_length": "short", "ending": "ด", "ending_type": "dead", "tone": "low", "audio_url": null, "meaning": "to stop", "mnemonic": "Low tone, like a whisper to halt", "emoji": "🛑", "category_id": 49, "word_id": null },
        { "id": 26, "symbol": "แมว", "initial_consonant": "ม", "consonant_class": "low", "vowel": "แ", "vowel_length": "long", "ending": "ว", "ending_type": "live", "tone": "mid", "audio_url": null, "meaning": "cat", "mnemonic": "Mid tone, neutral like a purr", "emoji": "🐱", "category_id": 45, "word_id": null },
        { "id": 27, "symbol": "จัก", "initial_consonant": "จ", "consonant_class": "mid", "vowel": "ะ", "vowel_length": "short", "ending": "ก", "ending_type": "dead", "tone": "mid", "audio_url": null, "meaning": "to know (archaic)", "mnemonic": "Low tone, calm like knowledge", "emoji": "🧠", "category_id": 46, "word_id": null },
        { "id": 28, "symbol": "เด็ก", "initial_consonant": "ด", "consonant_class": "mid", "vowel": "เ", "vowel_length": "short", "ending": "ก", "ending_type": "dead", "tone": "mid", "audio_url": null, "meaning": "child", "mnemonic": "Mid tone, neutral like simplicity", "emoji": "👦", "category_id": 48, "word_id": null },
        { "id": 29, "symbol": "หาง", "initial_consonant": "ห", "consonant_class": "high", "vowel": "า", "vowel_length": "long", "ending": "ง", "ending_type": "live", "tone": "rising", "audio_url": null, "meaning": "tail", "mnemonic": "Rising tone, like a wagging tail", "emoji": "🐕", "category_id": 47, "word_id": null },
        { "id": 30, "symbol": "รัก", "initial_consonant": "ร", "consonant_class": "mid", "vowel": "ะ", "vowel_length": "short", "ending": "ก", "ending_type": "dead", "tone": "mid", "audio_url": null, "meaning": "love", "mnemonic": "Mid tone, neutral like affection", "emoji": "❤️", "category_id": 48, "word_id": null },
        { "id": 31, "symbol": "อ้าว", "initial_consonant": "อ", "consonant_class": "mid", "vowel": "า", "vowel_length": "long", "ending": "ว", "ending_type": "live", "tone": "falling", "audio_url": null, "meaning": "oh! (exclamation)", "mnemonic": "Falling tone, like sudden surprise", "emoji": "😲", "category_id": 45, "word_id": null },
        { "id": 32, "symbol": "ข่า", "initial_consonant": "ข", "consonant_class": "high", "vowel": "่า", "vowel_length": "long", "ending": null, "ending_type": "live", "tone": "low", "audio_url": null, "meaning": "galangal", "mnemonic": "High-class with tone mark makes low tone", "emoji": "🧄", "category_id": 49, "word_id": null },
        { "id": 33, "symbol": "ข่าว", "initial_consonant": "ข", "consonant_class": "high", "vowel": "า", "vowel_length": "long", "ending": "ว", "ending_type": "live", "tone": "rising", "audio_url": null, "meaning": "news", "mnemonic": "High-class live syllable with ending keeps rising tone", "emoji": "📰", "category_id": 47, "word_id": null },
        { "id": 34, "symbol": "ขาด", "initial_consonant": "ข", "consonant_class": "high", "vowel": "า", "vowel_length": "long", "ending": "ด", "ending_type": "dead", "tone": "low", "audio_url": null, "meaning": "to lack", "mnemonic": "High-class long vowel dead syllable becomes low tone", "emoji": "➖", "category_id": 49, "word_id": null },
        { "id": 35, "symbol": "ก่า", "initial_consonant": "ก", "consonant_class": "mid", "vowel": "่า", "vowel_length": "long", "ending": null, "ending_type": "live", "tone": "low", "audio_url": null, "meaning": "crow (sound)", "mnemonic": "Mid-class with ไม้เอก makes low tone", "emoji": "🐓", "category_id": 49, "word_id": null },
        { "id": 36, "symbol": "ก้า", "initial_consonant": "ก", "consonant_class": "mid", "vowel": "้า", "vowel_length": "long", "ending": null, "ending_type": "live", "tone": "falling", "audio_url": null, "meaning": "to value", "mnemonic": "Mid-class with ไม้โท makes falling tone", "emoji": "💰", "category_id": 49, "word_id": null },
        { "id": 37, "symbol": "ก๋า", "initial_consonant": "ก", "consonant_class": "mid", "vowel": "๋า", "vowel_length": "long", "ending": null, "ending_type": "live", "tone": "rising", "audio_url": null, "meaning": "tea (Northern dialect)", "mnemonic": "Mid-class with ไม้ตรี makes rising tone", "emoji": "🍵", "category_id": 47, "word_id": null },
        { "id": 38, "symbol": "ค่า", "initial_consonant": "ค", "consonant_class": "low", "vowel": "่้า", "vowel_length": "long", "ending": null, "ending_type": "live", "tone": "falling", "audio_url": null, "meaning": "value", "mnemonic": "Low-class with ไม้โท makes falling tone", "emoji": "💲", "category_id": 49, "word_id": null },
        { "id": 39, "symbol": "ค๋า", "initial_consonant": "ค", "consonant_class": "low", "vowel": "๋า", "vowel_length": "long", "ending": null, "ending_type": "live", "tone": "high", "audio_url": null, "meaning": "ancient musical instrument", "mnemonic": "Low-class with ไม้ตรี makes high tone", "emoji": "🎻", "category_id": 46, "word_id": null },
        { "id": 40, "symbol": "เฒ่า", "initial_consonant": "ฐ", "consonant_class": "high", "vowel": "เ-า", "vowel_length": "long", "ending": null, "ending_type": "dead", "tone": "low", "audio_url": null, "meaning": "elderly", "mnemonic": "High-class with implicit dead syllable (เ-า) becomes low tone", "emoji": "👴", "category_id": 49, "word_id": null },
        { "id": 41, "symbol": "โผน", "initial_consonant": "ผ", "consonant_class": "high", "vowel": "โ-", "vowel_length": "long", "ending": "น", "ending_type": "live", "tone": "rising", "audio_url": null, "meaning": "to leap", "mnemonic": "High-class with โ- vowel pattern keeps rising tone", "emoji": "🤸", "category_id": 47, "word_id": null },
        { "id": 42, "symbol": "เหงา", "initial_consonant": "ห", "consonant_class": "high", "vowel": "เ-า", "vowel_length": "long", "ending": null, "ending_type": "dead", "tone": "low", "audio_url": null, "meaning": "lonely", "mnemonic": "High-class with เ-า vowel pattern becomes low tone", "emoji": "😔", "category_id": 49, "word_id": null },
        { "id": 43, "symbol": "คับ", "initial_consonant": "ค", "consonant_class": "low", "vowel": "ั", "vowel_length": "short", "ending": "บ", "ending_type": "dead", "tone": "high", "audio_url": null, "meaning": "tight", "mnemonic": "Low-class short vowel dead syllable becomes high tone", "emoji": "👖", "category_id": 46, "word_id": null },
        { "id": 44, "symbol": "พลัด", "initial_consonant": "พ", "consonant_class": "low", "vowel": "ั", "vowel_length": "short", "ending": "ด", "ending_type": "dead", "tone": "high", "audio_url": null, "meaning": "to slip", "mnemonic": "Low-class short vowel dead syllable becomes high tone", "emoji": "⚠️", "category_id": 46, "word_id": null },
        { "id": 45, "symbol": "คาด", "initial_consonant": "ค", "consonant_class": "low", "vowel": "า", "vowel_length": "long", "ending": "ด", "ending_type": "dead", "tone": "falling", "audio_url": null, "meaning": "to expect", "mnemonic": "Low-class long vowel dead syllable becomes falling tone", "emoji": "🔮", "category_id": 49, "word_id": null },
        { "id": 46, "symbol": "โพธ", "initial_consonant": "พ", "consonant_class": "low", "vowel": "โ-", "vowel_length": "long", "ending": "ธ", "ending_type": "dead", "tone": "falling", "audio_url": null, "meaning": "enlightenment (Buddhist term)", "mnemonic": "Low-class long vowel dead syllable becomes falling tone", "emoji": "☸️", "category_id": 49, "word_id": null },
    ];

    // Upsert standalone syllables
    for (const syllable of syllableData) {
        await prisma.syllable.upsert({
            where: { id: syllable.id },
            update: syllable,
            create: syllable,
        });
    }

    // Seed words with their syllables
    await prisma.word.upsert({
        where: { id: 2 },
        update: {},
        create: {
            id: 2,
            symbol: "พัฒนา",
            meaning: "develop",
            syllables: {
                create: [
                    { "id": 16, "symbol": "พัด", "initial_consonant": "พ", "consonant_class": "low", "vowel": "ั", "vowel_length": "short", "ending": "ด", "ending_type": "dead", "tone": "high", "audio_url": null, "meaning": "part of develop", "mnemonic": null, "emoji": null, "category_id": 45 },
                    { "id": 17, "symbol": "ทา", "initial_consonant": "ท", "consonant_class": "mid", "vowel": "า", "vowel_length": "long", "ending": null, "ending_type": "live", "tone": "mid", "audio_url": null, "meaning": "part of develop", "mnemonic": null, "emoji": null, "category_id": 45 },
                    { "id": 18, "symbol": "นา", "initial_consonant": "น", "consonant_class": "low", "vowel": "า", "vowel_length": "long", "ending": null, "ending_type": "live", "tone": "mid", "audio_url": null, "meaning": "part of develop", "mnemonic": null, "emoji": null, "category_id": 45 },
                ],
            },
        },
    });

    await prisma.word.upsert({
        where: { id: 3 },
        update: {},
        create: {
            id: 3,
            symbol: "มหาวิทยาลัย",
            meaning: "university",
            syllables: {
                create: [
                    { "id": 47, "symbol": "มะ", "initial_consonant": "ม", "consonant_class": "low", "vowel": "ะ", "vowel_length": "short", "ending": null, "ending_type": "live", "tone": "mid", "audio_url": null, "meaning": "part of university", "mnemonic": null, "emoji": null, "category_id": 45 },
                    { "id": 48, "symbol": "หา", "initial_consonant": "ห", "consonant_class": "high", "vowel": "า", "vowel_length": "long", "ending": null, "ending_type": "live", "tone": "rising", "audio_url": null, "meaning": "part of university", "mnemonic": null, "emoji": null, "category_id": 47 },
                    { "id": 49, "symbol": "วิท", "initial_consonant": "ว", "consonant_class": "low", "vowel": "ิ", "vowel_length": "short", "ending": "ท", "ending_type": "dead", "tone": "high", "audio_url": null, "meaning": "part of university", "mnemonic": null, "emoji": null, "category_id": 46 },
                    { "id": 50, "symbol": "ยา", "initial_consonant": "ย", "consonant_class": "low", "vowel": "า", "vowel_length": "long", "ending": null, "ending_type": "live", "tone": "mid", "audio_url": null, "meaning": "part of university", "mnemonic": null, "emoji": null, "category_id": 45 },
                    { "id": 51, "symbol": "ไล", "initial_consonant": "ล", "consonant_class": "low", "vowel": "ไ", "vowel_length": "long", "ending": null, "ending_type": "dead", "tone": "mid", "audio_url": null, "meaning": "part of university", "mnemonic": null, "emoji": null, "category_id": 45 },
                ],
            },
        },
    });

    await prisma.word.upsert({
        where: { id: 4 },
        update: {},
        create: {
            id: 4,
            symbol: "อาหาร",
            meaning: "food",
            syllables: {
                create: [
                    { "id": 52, "symbol": "อา", "initial_consonant": "อ", "consonant_class": "mid", "vowel": "า", "vowel_length": "long", "ending": null, "ending_type": "live", "tone": "mid", "audio_url": null, "meaning": "part of food", "mnemonic": null, "emoji": null, "category_id": 48 },
                    { "id": 53, "symbol": "หาน", "initial_consonant": "ห", "consonant_class": "high", "vowel": "า", "vowel_length": "long", "ending": "น", "ending_type": "live", "tone": "rising", "audio_url": null, "meaning": "part of food", "mnemonic": null, "emoji": null, "category_id": 47 },
                ],
            },
        },
    });

    await prisma.word.upsert({
        where: { id: 5 },
        update: {},
        create: {
            id: 5,
            symbol: "สวัสดี",
            meaning: "hello",
            syllables: {
                create: [
                    { "id": 54, "symbol": "สะ", "initial_consonant": "ส", "consonant_class": "high", "vowel": "ะ", "vowel_length": "short", "ending": null, "ending_type": "live", "tone": "low", "audio_url": null, "meaning": "part of hello", "mnemonic": null, "emoji": null, "category_id": 49 },
                    { "id": 55, "symbol": "วัด", "initial_consonant": "ว", "consonant_class": "low", "vowel": "ั", "vowel_length": "short", "ending": "ด", "ending_type": "dead", "tone": "high", "audio_url": null, "meaning": "part of hello", "mnemonic": null, "emoji": null, "category_id": 46 },
                    { "id": 56, "symbol": "ดี", "initial_consonant": "ด", "consonant_class": "mid", "vowel": "ี", "vowel_length": "long", "ending": null, "ending_type": "live", "tone": "mid", "audio_url": null, "meaning": "part of hello", "mnemonic": null, "emoji": null, "category_id": 48 },
                ],
            },
        },
    });

    // Verify results
    const updatedSyllables = await prisma.syllable.findMany({
        select: { id: true, symbol: true, tone: true, consonantClass: true, categoryId: true, wordId: true },
    });
    const words = await prisma.word.findMany({
        select: {
            id: true,
            symbol: true,
            meaning: true,
            syllables: {
                select: { id: true, symbol: true, tone: true },
            },
        },
    });
    console.log("Updated syllables:", updatedSyllables);
    console.log("Words:", words);
}

// Execute the seed function
try {
    await seed();
    console.log("Seeding complete");
} catch (e) {
    console.error("Seeding error:", e);
} finally {
    await prisma.$disconnect();
}