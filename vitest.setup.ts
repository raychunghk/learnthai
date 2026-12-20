// vitest.setup.ts (in root)
import { vi } from "vitest";

// Mock console.error to suppress warnings (optional)
vi.spyOn(console, "error").mockImplementation(() => {});
