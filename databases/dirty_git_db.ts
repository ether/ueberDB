import AbstractDatabase, { type Settings } from "../lib/AbstractDatabase";
import { dirname } from "node:path";
import { simpleGit } from "simple-git";
/**
 * 2011 Peter 'Pita' Martischka
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS-IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import DirtyImport from "dirty-ts";

// dirty-ts is a CJS package that exposes the constructor as `module.exports.default`
// with the `__esModule` marker. Under Node's ESM-to-CJS interop, the default
// import resolves to the whole `module.exports` object (not the constructor),
// so unwrap `.default` if it's present.
const Dirty: any = (DirtyImport as any).default ?? DirtyImport;

export default class extends AbstractDatabase {
  public db: any;
  constructor(settings: Settings) {
    super(settings);
    // @ts-ignore
    this.db = null;

    if (!settings || !settings.filename) {
      settings = {};
    }

    this.settings = settings;

    // set default settings
    this.settings.cache = 0;
    this.settings.writeInterval = 0;
    this.settings.json = false;
  }

  init(callback: () => void) {
    this.db = new Dirty(this.settings.filename);
    this.db.on("load", (err: Error) => {
      callback();
    });
  }

  get(key: string, callback: (err: string | any, value: string) => void) {
    callback(null, this.db.get(key));
  }

  findKeys(key: string, notKey: string, callback: (v: any, keys: string[]) => {}) {
    const keys: string[] = [];
    const regex = this.createFindRegex(key, notKey);
    this.db.forEach((key: string, val: string) => {
      if (key.search(regex) !== -1) {
        keys.push(key);
      }
    });
    callback(null, keys);
  }

  set(key: string, value: string, callback: () => {}) {
    this.db.set(key, value, callback);
    void this.gitCommit(dirname(this.settings.filename!));
  }

  /**
   * Adds and commits the `.db` files in `databasePath`, then tries to push them
   * to the configured remote.
   *
   * simple-git 4 dropped the fluent `.silent()` method (its logging now goes
   * through the `debug` package) and rejects every task that fails, so the
   * whole chain is awaited inside a try/catch: a failing commit or push (for
   * example when no remote is configured) must never crash the process or
   * break the write that triggered it.
   */
  private async gitCommit(databasePath: string) {
    try {
      await simpleGit(databasePath)
        .add("./*.db")
        .commit("Automated commit...")
        .push(["-u", "origin", "master"]);
      console.debug("Stored git commit");
    } catch (err) {
      console.debug("Failed to store git commit", err);
    }
  }

  remove(key: string, callback: () => {}) {
    this.db.rm(key, callback);
  }

  close(callback: () => void) {
    this.db.close();
    if (callback) callback();
  }
}
