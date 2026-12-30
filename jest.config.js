const nextJest = require("next/jest");

const createJestConfig = nextJest({
  // Provide the path to your Next.js app to load next.config.js and .env files
  dir: "./",
});

// Add any custom config to be passed to Jest
const customJestConfig = {
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
  testEnvironment: "jest-environment-jsdom",
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/$1",
  },
  modulePathIgnorePatterns: [String.raw`[/\\]\.next[/\\]`],
  testPathIgnorePatterns: [
    String.raw`[/\\]node_modules[/\\]`,
    String.raw`[/\\]\.next[/\\]`,
  ],
  // Transform ESM modules from bson, mongodb, and mongoose packages
  // These packages use ESM exports which need to be transformed for Jest
  transformIgnorePatterns: ["/node_modules/(?!(bson|mongodb|mongoose)/)"],
  collectCoverageFrom: [
    "lib/**/*.{js,jsx,ts,tsx}",
    "utils/**/*.{js,jsx,ts,tsx}",
    "components/**/*.{js,jsx,ts,tsx}",
    "!**/*.d.ts",
    "!**/node_modules/**",
  ],
};

// createJestConfig is exported this way to ensure that next/jest can load the Next.js config which is async
module.exports = createJestConfig(customJestConfig);
