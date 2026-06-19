const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

console.log("Cleaning dist directory...");

fs.rmSync(path.join(__dirname, "dist"), { recursive: true, force: true });

console.log("Building ESM...");

execSync("npx tsc -p tsconfig.esm.json", { stdio: "inherit" });
fs.writeFileSync(
  path.join(__dirname, "dist/esm/package.json"),
  JSON.stringify({ type: "module" }, null, 2),
);

console.log("Building CJS...");

execSync("npx tsc -p tsconfig.cjs.json", { stdio: "inherit" });
fs.writeFileSync(
  path.join(__dirname, "dist/cjs/package.json"),
  JSON.stringify({ type: "commonjs" }, null, 2),
);

console.log("Build completed successfully!");
