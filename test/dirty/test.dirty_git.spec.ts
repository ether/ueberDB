import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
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

describe("dirtygit driver", () => {
  let dir: string;
  let db: any;

  beforeAll(async () => {
    dir = mkdtempSync(join(tmpdir(), "ueberdb-dirtygit-"));
    git(dir, "init", "-q");
    // A commit needs an identity and must not be signed; neither can be
    // assumed to be configured on the machine running the tests.
    git(dir, "config", "user.email", "ueberdb@example.com");
    git(dir, "config", "user.name", "ueberDB test");
    git(dir, "config", "commit.gpgsign", "false");

    db = new Database(
      "dirtygit",
      { filename: join(dir, "test.db") },
      { cache: 0, writeInterval: 0 },
    );
    await db.init();
  });

  afterAll(async () => {
    await db?.close();
    rmSync(dir, { recursive: true, force: true });
  });

  it("stores and reads back values", async () => {
    await db.set("key1", "value1");
    expect(await db.get("key1")).toBe("value1");
  });

  it("commits the database files after a set", async () => {
    await db.set("key2", "value2");

    // The add/commit/push is fire-and-forget, so wait for the commit to appear.
    // This repository has no remote, so the push always fails - that failure
    // has to be swallowed instead of crashing the process.
    const deadline = Date.now() + 30_000;
    let log = gitLog(dir);
    while (!log && Date.now() < deadline) {
      await new Promise((resolve) => setTimeout(resolve, 250));
      log = gitLog(dir);
    }

    expect(log).not.toBe("");

    // the commit must contain the database file itself
    const files = git(dir, "log", "-1", "--name-only", "--pretty=format:");
    expect(files.split("\n")).toContain("test.db");
  });
});
