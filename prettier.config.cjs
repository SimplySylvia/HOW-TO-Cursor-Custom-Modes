module.exports = {
  tabWidth: 2,
  useTabs: false,
  importOrder: ["^react$", "<THIRD_PARTY_MODULES>", "^[./]"],
  importOrderSeparation: true,
  plugins: [
    "@trivago/prettier-plugin-sort-imports",
    "prettier-plugin-tailwindcss",
  ],
  overrides: [
    {
      files: "./app/entry.server.tsx",
      options: {
        pluginSearchDirs: [
          "./node_modules/@trivago/prettier-plugin-sort-imports",
        ],
        plugins: [],
      },
    },
  ],
};
