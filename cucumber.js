module.exports = {
  default: [
    "--require-module ts-node/register",    // Enables TypeScript support
    "--require src/steps/**/*.ts", // Adjust path as needed
    "--format progress",
    "src/features/**/*.feature"           // Adjust to your .feature file location
  ].join(" ")
};