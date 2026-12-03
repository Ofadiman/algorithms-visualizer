import { defineConfig } from "oxlint";

export default defineConfig({
  plugins: ["react", "unicorn", "typescript", "oxc"],
  ignorePatterns: [
    "node_modules/**",
    "dist/**",
    "storybook-static/**",
    "coverage/**",
    "src/routeTree.gen.ts",
  ],
});
