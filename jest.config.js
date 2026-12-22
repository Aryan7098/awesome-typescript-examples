module.exports = {
  testMatch: ["**/tests/**/*.test.ts"],
  transform: {
    "\\.ts$": "@swc/jest",
    // @faker-js/faker v10 is published as ESM only, so transpile it to CommonJS for Jest
    "\\.m?js$": [
      "@swc/jest",
      {
        jsc: { parser: { syntax: "ecmascript" } },
        module: { type: "commonjs" },
      },
    ],
  },
  transformIgnorePatterns: ["/node_modules/(?!@faker-js/faker/)"],
};
