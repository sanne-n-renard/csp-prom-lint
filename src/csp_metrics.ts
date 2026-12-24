import { readFileSync, writeFileSync, renameSync } from "node:fs";
const cfg = readFileSync(process.argv[2] ?? "csp.toml", "utf8");
const unsafe = (cfg.match(/unsafe-inline|unsafe-eval/g) ?? []).length;
const out = [
  "# TYPE csp_unsafe_directives gauge",
  `csp_unsafe_directives ${unsafe}`,
].join("\n") + "\n";
const tmp = "csp.prom.tmp";
writeFileSync(tmp, out, "utf8");
renameSync(tmp, "csp.prom");