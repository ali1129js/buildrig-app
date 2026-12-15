import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";

// Vanilla TypeScript app (no React), so there are no React plugins here (BR-08).
export default tseslint.config(
  { ignores: ["dist", "coverage", "docs"] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.strict],
    files: ["**/*.ts"],
    languageOptions: { ecmaVersion: 2022, globals: globals.browser },
  },
  {
    files: ["scripts/**/*.mjs", "eslint.config.js", "vite.config.ts"],
    languageOptions: { globals: globals.node },
  },
);
