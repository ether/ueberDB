import { test } from "node:test";
import assert from "node:assert/strict";
import { toGab } from "./to-gab.mjs";

// Shape written by `vitest bench --reporter=json --outputFile.json=...` (vitest 5):
// benchmarks hang off the test case that ran them.
const sampleVitestJson = {
  testResults: [
    {
      name: "/repo/benchmarks/cache.bench.ts",
      assertionResults: [
        {
          ancestorTitles: ["cache"],
          fullName: "cache getHit",
          title: "getHit",
          benchmarks: [
            {
              name: "cache > getHit",
              tasks: [{ name: "getHit", latency: { mean: 0.00285 }, throughput: { mean: 350000 } }],
            },
          ],
        },
        {
          ancestorTitles: ["cache"],
          fullName: "cache flushBigCache",
          title: "flushBigCache",
          benchmarks: [
            {
              name: "cache > flushBigCache",
              tasks: [
                { name: "flushBigCache", latency: { mean: 0.0153 }, throughput: { mean: 65000 } },
              ],
            },
          ],
        },
      ],
    },
  ],
};

test("toGab maps each bench to customBiggerIsBetter with throughput.mean as value", () => {
  const out = toGab(sampleVitestJson);
  assert.deepEqual(out, [
    { name: "cache / getHit", unit: "ops/sec", value: 350000 },
    { name: "cache / flushBigCache", unit: "ops/sec", value: 65000 },
  ]);
});

test("toGab tolerates empty/missing structure", () => {
  assert.deepEqual(toGab({}), []);
  assert.deepEqual(toGab({ testResults: [{ assertionResults: [] }] }), []);
  assert.deepEqual(
    toGab({ testResults: [{ assertionResults: [{ ancestorTitles: ["cache"] }] }] }),
    [],
  );
});
