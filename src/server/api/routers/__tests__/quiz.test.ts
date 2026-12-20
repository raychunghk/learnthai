// src/server/api/routers/__tests__/quiz.test.ts
import { quizRouter } from "@/server/api/routers/quiz";
import { createCallerFactory, createTRPCRouter } from "@/server/api/trpc";
import { vi } from "vitest";

// Define the type for the mocked Prisma client
type PrismaMock = {
  item: {
    count: () => Promise<number>;
    findMany: (options: any) => Promise<any[]>;
  };
};

// Mock the Prisma client manually
const prismaMock: PrismaMock = {
  item: {
    count: vi.fn(),
    findMany: vi.fn(),
  },
};

// Create a test context with the mocked Prisma client
const createTestContext = () => ({
  db: prismaMock,
});

// Create a caller for the quiz router
const appRouter = createTRPCRouter({
  quiz: quizRouter,
});
const createCaller = createCallerFactory(appRouter);
const caller = createCaller(createTestContext());

describe("quizRouter", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("getRandomItem returns a random item when items exist", async () => {
    // Arrange
    prismaMock.item.count.mockResolvedValue(3);
    prismaMock.item.findMany.mockResolvedValue([
      { id: 14, symbol: "มา", tone: "mid" },
    ]);

    // Act
    const result = await caller.quiz.getRandomItem();

    // Assert
    expect(result).toEqual({
      id: 14,
      symbol: "มา",
      tone: "mid",
    });
    expect(prismaMock.item.count).toHaveBeenCalledTimes(1);
    expect(prismaMock.item.findMany).toHaveBeenCalledWith({
      take: 1,
      skip: expect.any(Number),
      select: { id: true, symbol: true, tone: true },
    });
  });

  it("getRandomItem throws an error when no items exist", async () => {
    // Arrange
    prismaMock.item.count.mockResolvedValue(0);

    // Act & Assert
    await expect(caller.quiz.getRandomItem()).rejects.toThrow(
      "No items found in the database",
    );
    expect(prismaMock.item.count).toHaveBeenCalledTimes(1);
    expect(prismaMock.item.findMany).not.toHaveBeenCalled();
  });

  it("getRandomItem calls findMany with a valid skip value", async () => {
    // Arrange
    prismaMock.item.count.mockResolvedValue(5);
    prismaMock.item.findMany.mockResolvedValue([
      { id: 77, symbol: "(none)", tone: null },
    ]);

    // Act
    await caller.quiz.getRandomItem();

    // Assert
    const findManyCall = prismaMock.item.findMany.mock.calls[0][0];
    expect(findManyCall.skip).toBeGreaterThanOrEqual(0);
    expect(findManyCall.skip).toBeLessThan(5);
    expect(findManyCall.take).toEqual(1);
    expect(findManyCall.select).toEqual({
      id: true,
      symbol: true,
      tone: true,
    });
  });
});
