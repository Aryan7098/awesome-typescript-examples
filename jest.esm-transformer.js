// Separate module path so Jest does not reuse the TypeScript @swc/jest config
// (Jest caches transformers by path) when transpiling ESM-only dependencies.
module.exports = require("@swc/jest");
