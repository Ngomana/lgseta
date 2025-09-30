
import baseConfig from "@athlon/eslint-config/base";
import reactConfig from "@athlon/eslint-config/react";

/** @type {import('typescript-eslint').Config} */
export default [
  {
    ignores: ["dist/**"],
  },
  ...baseConfig,
  ...reactConfig,
];
