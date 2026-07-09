import next from "eslint-config-next";

const config = [
  ...next,
  {
    languageOptions: {
      parserOptions: {
        project: true,
      },
    },
    rules: {
      "sort-imports": ["error", { ignoreDeclarationSort: true }],
    },
  },
  {
    ignores: [
      ".next/**",
      "next-env.d.ts",
      "node_modules/**",
      "src/gql/**",
      "public/sw.js",
      "public/workbox-*.js",
    ],
  },
];

export default config;
