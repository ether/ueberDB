import { afterAll, beforeAll, describe, test } from "vitest";
import { Database } from "../lib/CacheAndBufferLayer";
import { createMemoryBackend } from "./lib/memory-backend.mjs";

const noopLogger = {
  debug() {},
  info() {},
  warn() {},
  error() {},
  isDebugEnabled: () => false,
  isInfoEnabled: () => false,
  isWarnEnabled: () => false,
  isErrorEnabled: () => false,
};

const payload = (i) => ({ a: "x".repeat(64), n: i, nested: { b: i % 7, list: [1, 2, 3] } });
const nextTick = () => new Promise((r) => setImmediate(r));
const NO_AUTO_FLUSH = 3_600_000;
const POP = 20_000;
// Bounded keyspace for set/remove so the cache (and backing Map) reach a steady
// state instead of growing for the whole run — keeps the workload (and memory)
// constant so the regression signal is stable across iterations.
const KS = 50_000;

let setDb;
let hitDb;
let missDb;
let rmDb;
let flushDb;
let bigDb;
let setI = 0;
let hitI = 0;
let missI = 0;
let rmI = 0;
let flushR = 0;
let bigR = 0;

// vitest bench skips describe-level beforeAll/afterAll hooks (vitest 4.1.8 limitation).
// These must live at file scope so @vitest/runner executes them around the file suite.
beforeAll(async () => {
  // set: unbuffered (writeInterval 0) so each awaited set completes at once.
  // Cache holds the whole bounded keyspace so sets reach steady state (overwrite
  // existing keys) rather than inserting ever-new entries.
  setDb = new Database(createMemoryBackend(), { cache: KS + 10, writeInterval: 0 }, noopLogger);
  await setDb.init();

  // getHit: prefill + a priming read pass so timed gets hit the cache fast path.
  hitDb = new Database(createMemoryBackend(), { cache: POP + 10, writeInterval: 0 }, noopLogger);
  await hitDb.init();
  for (let i = 0; i < POP; i++) await hitDb.set("hit:" + i, payload(i));
  for (let i = 0; i < POP; i++) await hitDb.get("hit:" + i);

  // getMiss: keys never written -> falls through to the backend each time.
  missDb = new Database(createMemoryBackend(), { cache: 1000, writeInterval: 0 }, noopLogger);
  await missDb.init();

  // remove: remove(key) is set(key,null); idempotent, no prefill needed.
  rmDb = new Database(createMemoryBackend(), { cache: KS + 10, writeInterval: 0 }, noopLogger);
  await rmDb.init();

  // flush: small cache, dirty a batch then flush.
  flushDb = new Database(
    createMemoryBackend(),
    { cache: 4000, writeInterval: NO_AUTO_FLUSH },
    noopLogger,
  );
  await flushDb.init();

  // flushBigCache: large mostly-clean cache; flush() iterates the dirty Set
  // instead of scanning the LRU. Prime POP clean entries once.
  bigDb = new Database(
    createMemoryBackend(),
    { cache: POP + 1000, writeInterval: NO_AUTO_FLUSH },
    noopLogger,
  );
  await bigDb.init();
  const prime = [];
  for (let i = 0; i < POP; i++) prime.push(bigDb.set("big:" + i, payload(i)));
  await nextTick();
  await bigDb.flush();
  await Promise.all(prime);
}, 120000);

afterAll(async () => {
  await Promise.all([setDb, hitDb, missDb, rmDb, flushDb, bigDb].map((d) => d && d.close()));
});

describe("cache", () => {
  test("set", async ({ bench }) => {
    await bench("set", async () => {
      await setDb.set("set:" + (setI++ % KS), payload(setI));
    }).run();
  });

  test("getHit", async ({ bench }) => {
    await bench("getHit", async () => {
      await hitDb.get("hit:" + (hitI++ % POP));
    }).run();
  });

  test("getMiss", async ({ bench }) => {
    await bench("getMiss", async () => {
      await missDb.get("miss:" + missI++);
    }).run();
  });

  test("remove", async ({ bench }) => {
    await bench("remove", async () => {
      await rmDb.remove("rm:" + (rmI++ % KS));
    }).run();
  });

  test("flush", async ({ bench }) => {
    await bench("flush", async () => {
      const ps = [];
      // Reuse a bounded set of round-buckets (8 * 500 = 4000 keys = cache size) so
      // the backing Map stays at steady state; re-setting a bucket re-dirties it.
      for (let j = 0; j < 500; j++) ps.push(flushDb.set(`f:${flushR % 8}:${j}`, payload(j)));
      flushR++;
      await nextTick();
      await flushDb.flush();
      await Promise.all(ps);
    }).run();
  });

  test("flushBigCache", async ({ bench }) => {
    await bench("flushBigCache", async () => {
      const ps = [];
      for (let j = 0; j < 10; j++) ps.push(bigDb.set("big:" + ((bigR * 10 + j) % POP), payload(j)));
      bigR++;
      await nextTick();
      await bigDb.flush();
      await Promise.all(ps);
    }).run();
  });
});
