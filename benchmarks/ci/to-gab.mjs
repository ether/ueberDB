import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Convert a `vitest bench --reporter=json --outputFile.json=...` report into the
// github-action-benchmark `customBiggerIsBetter` format. We track ops/sec: a DROP
// is what alerts. Vitest 5 has no `--outputJson`; the json reporter attaches every
// benchmark to the test case that ran it, so results live at
// `testResults[].assertionResults[].benchmarks[].tasks[]` and the throughput we
// tracked as `hz` is now `tasks[].throughput.mean`. Bench name is
// "<describe> / <bench>", derived from the innermost suite of the test case plus
// the benchmark task name.
export function toGab(vitestJson) {
  const out = [];
  for (const file of vitestJson?.testResults ?? []) {
    for (const testCase of file?.assertionResults ?? []) {
      const label = testCase?.ancestorTitles?.at(-1) || "bench";
      for (const group of testCase?.benchmarks ?? []) {
        for (const task of group?.tasks ?? []) {
          const hz = task?.throughput?.mean;
          if (typeof hz !== "number") continue;
          out.push({ name: `${label} / ${task.name}`, unit: "ops/sec", value: hz });
        }
      }
    }
  }
  return out;
}

function main() {
  const dir = path.dirname(fileURLToPath(import.meta.url));
  const input = path.join(dir, "results.json");
  const output = path.join(dir, "output.json");
  const data = JSON.parse(readFileSync(input, "utf8"));
  const gab = toGab(data);
  mkdirSync(dir, { recursive: true });
  writeFileSync(output, JSON.stringify(gab, null, 2));
  console.log(`Wrote ${output} with ${gab.length} benchmark(s)`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  main();
}
