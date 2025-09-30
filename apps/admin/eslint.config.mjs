//import { nextJsConfig } from "@repo/eslint-config/next-js";

//[>* @type {import("eslint").Linter.Config} <]
//export default nextJsConfig;

import baseConfig, { restrictEnvAccess } from "@athlon/eslint-config/base";
import nextjsConfig from "@athlon/eslint-config/nextjs";
import reactConfig from "@athlon/eslint-config/react";

/** @type {import('typescript-eslint').Config} */
export default [
  {
    ignores: [".next/**"],
  },
  ...baseConfig,
  ...reactConfig,
  ...nextjsConfig,
  ...restrictEnvAccess,
];
