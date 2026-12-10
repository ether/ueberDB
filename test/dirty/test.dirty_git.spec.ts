import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi, type MockInstance } from "vitest";
import { Database } from "../../index";

const git = (cwd: string, ...args: string[]) =>
  execFileSync("git", args, { cwd, encoding: "utf8" }).trim();

// `git log` exits non-zero in a repository without any commits yet, so the
// polling below treats a failing command as "no commit yet".
const gitLog = (cwd: string) => {
  try {
    return git(cwd, "log", "--oneline");
  } catch {
    return "";
  }
};

/** Number of commits in the repository (0 while it has none yet). */
const commitCount = (cwd: string) => {
  const log = gitLog(cwd);
  return log === "" ? 0 : log.split("\n").length;
};

/** The contents of a committed file, or "" when there is no such commit. */
const committedFile = (cwd: string, path: string) => {
  try {
    return git(cwd, "show", `HEAD:${path}`);
  } catch {
    return "";
  }
};

// The driver reports the outcome of its background git task through these two
// messages; they are the only way for a test to see that the task settled.
const TASK_SUCCEEDED = "Stored git commit";
const TASK_FAILED = "Failed to store git commit";

/** Polls `check` until it returns something truthy, or the deadline passes. */
const waitFor = async <T>(check: () => T | Promise<T>, timeoutMs = 30_000): Promise<T> => {
  const deadline = Date.now() + timeoutMs;
  for (;;) {
    const result = await check();
    if (result) return result;
    if (Date.now() >= deadline) return result;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
};

describe("dirtygit driver", () => {
  // Every test gets its own repository *and* database, so no assertion can be
  // satisfied by work performed by another test.
  let root: string;
  let dir: string;
  let db: any;
  let debug: MockInstance;
  // Number of sets performed by the current test - each one starts exactly one
  // background git task that has to be waited for before teardown.
  let writes = 0;

  /** Outcomes of the background git tasks started so far. */
  const taskOutcomes = () =>
    debug.mock.calls.filter(([message]) => message === TASK_SUCCEEDED || message === TASK_FAILED);

  /** Writes through the driver, remembering that a git task was started. */
  const write = async (key: string, value: string) => {
    ++writes;
    await db.set(key, value);
  };

  beforeEach(async () => {
    root = mkdtempSync(join(tmpdir(), "ueberdb-dirtygit-"));
    dir = join(root, "repo");
    mkdirSync(dir);
    git(dir, "init", "-q", "--initial-branch=master");
    // A commit needs an identity and must not be signed; neither can be
    // assumed to be configured on the machine running the tests.
    git(dir, "config", "user.email", "ueberdb@example.com");
    git(dir, "config", "user.name", "ueberDB test");
    git(dir, "config", "commit.gpgsign", "false");
    // The driver stages the fixture with a plain `git add`, so a global ignore
    // rule (for example a developer's core.excludesFile ignoring *.db) would
    // keep the database file out of the commit. Point the repository at an
    // empty local excludes file to neutralise those rules.
    const excludesFile = join(root, "empty-excludes");
    writeFileSync(excludesFile, "");
    git(dir, "config", "core.excludesFile", excludesFile);
    // Deliberately no `origin` remote: the driver's push has to fail, and that
    // failure has to be swallowed instead of crashing the process.

    writes = 0;
    debug = vi.spyOn(console, "debug").mockImplementation(() => {});

    db = new Database(
      "dirtygit",
      { filename: join(dir, "test.db") },
      { cache: 0, writeInterval: 0 },
    );
    await db.init();
  });

  afterEach(async () => {
    // Wait for every background git task to report back before the repository
    // is deleted underneath it.
    await waitFor(() => taskOutcomes().length >= writes, 10_000);
    debug.mockRestore();
    await db?.close();
    db = null;
    rmSync(root, { recursive: true, force: true });
  });

  it("stores and reads back values", async () => {
    await write("key1", "value1");
    expect(await db.get("key1")).toBe("value1");
  });

  it("commits the database files after a set", async () => {
    // This repository starts out empty, so every commit in it was created by
    // this test - there is no earlier history that could satisfy the
    // assertions below.
    //
    // The driver starts the git task without waiting for dirty-ts to flush the
    // write, so a commit can capture the database file mid-write. Write until
    // a commit shows up whose copy of the file holds what was written.
    let key = "";
    let value = "";
    let committed = "";
    for (let i = 1; i <= 10; i++) {
      key = `key${i}`;
      value = `value${i}`;
      const commitsBefore = commitCount(dir);
      await write(key, value);
      await waitFor(() => commitCount(dir) > commitsBefore, 5_000);
      committed = committedFile(dir, "test.db");
      if (committed.includes(`"key":"${key}"`) && committed.includes(`"val":"${value}"`)) break;
    }

    expect(gitLog(dir)).not.toBe("");

    // the commit must contain the database file itself ...
    const files = git(dir, "log", "-1", "--name-only", "--pretty=format:");
    expect(files.split("\n")).toContain("test.db");

    // ... holding the value this test wrote
    expect(committed).toContain(`"key":"${key}"`);
    expect(committed).toContain(`"val":"${value}"`);
  });

  it("swallows the failed push when no remote is configured", async () => {
    await write("key3", "value3");

    // The push to the missing `origin` remote always fails; the driver has to
    // swallow that rejection instead of crashing the process.
    const failures = await waitFor(() => {
      const matched = debug.mock.calls.filter(([message]) => message === TASK_FAILED);
      // an empty array would be truthy, so only report real matches
      return matched.length > 0 ? matched : undefined;
    });
    expect(failures.length).toBeGreaterThan(0);
    const [message, err] = failures[failures.length - 1];
    expect(message).toBe(TASK_FAILED);
    expect(String((err as Error)?.message ?? err)).toMatch(/origin/);

    // Kept separate from the push assertion above: staging and committing are
    // caught by the same handler, so their errors must not be able to stand in
    // for "the push was attempted and its rejection was handled".
    expect(gitLog(dir)).not.toBe("");
    expect(git(dir, "log", "-1", "--name-only", "--pretty=format:").split("\n")).toContain(
      "test.db",
    );
  });
});
