const { readFileSync } = require("node:fs");
const mod = require("./index");
try {
  const input = JSON.parse(readFileSync(process.argv[2] || 0, "utf8"));
  console.log(JSON.stringify(mod.run(input), null, 2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
