import tseslint from "typescript-eslint";
import prettier from "eslint-config-prettier";
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

export default tseslint.config(...tseslint.configs.recommended, prettier, {
  rules: {
    "@typescript-eslint/no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
    "@typescript-eslint/no-explicit-any": "warn",
    "no-empty": ["warn", { allowEmptyCatch: false }],
  },
});
