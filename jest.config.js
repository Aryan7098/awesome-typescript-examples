module.exports = {
  testMatch: ["**/tests/**/*.test.ts"],
  transform: {
    "\\.ts$": [
      "@swc/jest",
      {
        jsc: {
          parser: { syntax: "typescript", decorators: true },
          transform: { legacyDecorator: true, decoratorMetadata: true },
        },
        module: { type: "commonjs" },
      },
    ],
    // @faker-js/faker v10 is published as ESM only, so transpile it to CommonJS for Jest
    "\\.m?js$": [
      "<rootDir>/jest.esm-transformer.js",
      {
        jsc: { parser: { syntax: "ecmascript" } },
        module: { type: "commonjs" },
      },
    ],
  },
  transformIgnorePatterns: ["/node_modules/(?!@faker-js/faker/)"],
};
