const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const walk = (directory) =>
  fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(fullPath) : [fullPath];
  });

const files = walk(path.join(__dirname, "../src")).filter((file) =>
  file.endsWith(".js"),
);

for (const file of files) {
  execFileSync(process.execPath, ["--check", file], { stdio: "inherit" });
}

JSON.parse(
  fs.readFileSync(path.join(__dirname, "../docs/openapi.json"), "utf8"),
);
console.info(`Checked ${files.length} JavaScript files and OpenAPI JSON`);
