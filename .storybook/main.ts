import { defineMain } from "@storybook/react-vite/node";

export default defineMain({
  framework: "@storybook/react-vite",
  stories: ["../src/components/**/*.stories.tsx"],
  core: {
    builder: {
      name: "@storybook/builder-vite",
      options: { viteConfigPath: ".storybook/vite.config.ts" },
    },
  },
  typescript: { reactDocgen: false },
  features: { docgenServer: false },
  staticDirs: ["../public"],
});
