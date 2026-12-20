import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { z } from "zod";

export const quizRouter = createTRPCRouter({
  getRule1To3Item: publicProcedure.query(async ({ ctx }) => {
    const toneMarks = ["่", "้", "๊", "๋"];
    const count = await ctx.db.syllable.count({
      where: {
        AND: toneMarks.map((mark) => ({
          symbol: { not: { contains: mark } },
        })),
      },
    });
    if (count === 0) {
      throw new Error("No syllables found for Rule #1, Rule #2, and Rule #3");
    }
    const skip = Math.floor(Math.random() * count);
    const syllables = await ctx.db.syllable.findMany({
      where: {
        AND: toneMarks.map((mark) => ({
          symbol: { not: { contains: mark } },
        })),
      },
      take: 1,
      skip,
      select: {
        id: true,
        symbol: true,
        tone: true,
        consonantClass: true,
        vowelLength: true, // Added for hint
        endingType: true, // Added for hint
        word: { select: { symbol: true } },
      },
    });
    return syllables[0];
  }),

  getRandomItemByLesson: publicProcedure
    .input(z.object({ lesson_id: z.number() }))
    .query(async ({ ctx, input }) => {
      const count = await ctx.db.syllable.count({
        where: { category: { lessonId: input.lesson_id } },
      });
      if (count === 0) throw new Error("No syllables in this lesson");
      const skip = Math.floor(Math.random() * count);
      const syllables = await ctx.db.syllable.findMany({
        where: { category: { lessonId: input.lesson_id } },
        take: 1,
        skip,
        select: {
          id: true,
          symbol: true,
          tone: true,
          consonantClass: true,
          vowelLength: true, // Added for hint
          endingType: true, // Added for hint
          word: { select: { symbol: true } },
        },
      });
      return syllables[0];
    }),

  getAllLessons: publicProcedure.query(async ({ ctx }) => {
    return ctx.db.lesson.findMany({
      select: {
        id: true,
        name: true,
        description: true,
      },
    });
  }),
});
