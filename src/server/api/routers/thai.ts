import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "../trpc";

export const thaiRouter = createTRPCRouter({
  getSet: publicProcedure.input(z.number()).query(async ({ ctx, input }) => {
    return ctx.db.set.findUnique({
      where: { id: input },
      include: { items: { include: { examples: true } } },
    });
  }),
  getAllSets: publicProcedure.query(async ({ ctx }) => {
    return ctx.db.set.findMany({
      include: { items: { include: { examples: true } } },
    });
  }),
});
