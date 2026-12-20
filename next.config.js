/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful
 * for Docker builds.
 */
import { env } from "./src/env.js";

const config = {
    assetPrefix: env.NEXT_PUBLIC_BASE_PREFIX,
    basePath: env.NEXT_PUBLIC_BASE_PREFIX,
    output: "standalone",
};

export default config;