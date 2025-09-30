import { fileURLToPath } from "url";
import createJiti from "jiti";

// Import env files to validate at build time. Use jiti so we can load .ts files in here.
createJiti(fileURLToPath(import.meta.url))("./src/env");

const config = {
  /** Enables hot reloading for local packages without a build step */
  transpilePackages: [
    "@athlon/api",
    "@athlon/auth",
    "@athlon/db",
    "@athlon/ui",
    // "@athlon/validations",
    "@athlon/tailwind",
  ],

  /** We already do linting and typechecking as separate tasks in CI */
  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: true },
};

export default config;
