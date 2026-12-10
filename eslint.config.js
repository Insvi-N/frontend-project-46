import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import js from "@eslint/js";
import stylistic from '@stylistic/eslint-plugin'

export default defineConfig([
  globalIgnores(['node_modules/', 'coverage/']),
  {
    files: ["**/*.js"],
    languageOptions: { globals: globals.node }
  },
  {
    files: ["**/*.js"],
    plugins: {
      js,
      '@stylistic': stylistic
    },
    extends: [
      "js/recommended"
    ],
    rules: {
      '@stylistic/indent': ['error', 2]
    }
  },
]);