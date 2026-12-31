window.BENCHMARK_DATA = {
  "lastUpdate": 1798737137110,
  "repoUrl": "https://github.com/ether/ueberDB",
  "entries": {
    "ueberDB benchmarks": [
      {
        "commit": {
          "author": {
            "email": "40429738+SamTV12345@users.noreply.github.com",
            "name": "SamTV12345",
            "username": "SamTV12345"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d7d60305c408ac17ce354eed38a9dfdcf4c2b34a",
          "message": "Perf/vitest bench ci (#1017)\n\n* docs(bench): design spec for vitest-bench CI regression tracking\n\nAdds a permanent CI job running vitest bench across cache+PG+Mongo,\ntracked over time via github-action-benchmark (history + alert on drop).\nComplements the existing before/after harness. Keep both.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>\n\n* docs(bench): implementation plan for vitest-bench CI tracking\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>\n\n* feat(bench): vitest cache benches + benchmark config/scripts\n\n* docs(bench): file-scope hooks in bench plan (vitest skips describe hooks)\n\nvitest bench 4.1.8 does not run beforeAll/afterAll declared inside a\ndescribe block (benches read NaN). Move hooks + shared state to file\nscope; keep bench() calls inside describe. Applies to all three bench\nfiles.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>\n\n* feat(bench): vitest postgres driver benches (testcontainers)\n\n* feat(bench): vitest mongo driver benches (testcontainers)\n\n* feat(bench): vitest-json -> github-action-benchmark adapter + bench:ci\n\n* ci(bench): track vitest benchmarks via github-action-benchmark\n\n* docs(bench): flag the cache getHit regression in README\n\nFinal review (C-1): the chart must not read as a uniform speedup. The\ncache commit traded cache-hit read throughput (-58%, structuredClone on\nthe read path) for the flush/doBulk wins; the lock-free get win needs\nconcurrency this sequential bench doesn't exercise.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>\n\n* ci(bench): run benchmark job on push only (least privilege + fix gh-pages)\n\nQodo flagged that the benchmark job granted contents: write on all events\nincluding pull_request, exposing a write-scoped token to PR-controlled code.\nIt also failed on PRs because github-action-benchmark unconditionally fetches\nthe (not-yet-existent) gh-pages branch (`couldn't find remote ref gh-pages`).\n\nPer the action's own guidance, run tracking ONLY on pushes to the default\nbranch: PRs never hold the write token and never fetch gh-pages, and history\nis persisted on push. Drops pull-requests:write and the auto-push expression.\ngh-pages must be created once (documented in the job comment).\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>\n\n* perf(bench): bound bench keyspaces for a stable regression signal\n\nQodo flagged that set/remove (cache) and set/doBulk (PG/Mongo) used\never-increasing keys, so the cache/backing Map and the DB table/collection\ngrew throughout a run — changing the workload (and memory) mid-measurement\nand weakening the regression signal. Cycle keys over a bounded keyspace so\nthe dataset reaches steady state and each iteration measures the same work.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-13T23:09:20+02:00",
          "tree_id": "420a83c69bb5f3fcffcbf0ff6ce8d851a3e4d8d3",
          "url": "https://github.com/ether/ueberDB/commit/d7d60305c408ac17ce354eed38a9dfdcf4c2b34a"
        },
        "date": 1781385532115,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cache / set",
            "value": 112550.93022586714,
            "unit": "ops/sec"
          },
          {
            "name": "cache / getHit",
            "value": 285419.2978685321,
            "unit": "ops/sec"
          },
          {
            "name": "cache / getMiss",
            "value": 592799.5608224153,
            "unit": "ops/sec"
          },
          {
            "name": "cache / remove",
            "value": 92667.13189429864,
            "unit": "ops/sec"
          },
          {
            "name": "cache / flush",
            "value": 531.2197041258829,
            "unit": "ops/sec"
          },
          {
            "name": "cache / flushBigCache",
            "value": 7246.162894813069,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / set",
            "value": 2327.0052378388623,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / get",
            "value": 2729.4802742021084,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / findKeys",
            "value": 142.84390825567547,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / doBulk",
            "value": 350.8809515218247,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / remove",
            "value": 2900.251084790033,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / set",
            "value": 2918.5637981032714,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / get",
            "value": 4337.817889729137,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / findKeys",
            "value": 906.7731721689656,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / doBulk",
            "value": 312.48518991867684,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / remove",
            "value": 3363.138343776877,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "john@mclear.co.uk",
            "name": "John McLear",
            "username": "JohnMcLear"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c6bc61139e44fccf2f38773113994052490c615b",
          "message": "test: guard that an open Database keeps the host event loop alive (#1022)\n\nFor years the cache layer created an always-on, *referenced* `setInterval`\nflush timer in its constructor, which had the side effect of anchoring the\nhost process's event loop for as long as a Database was open. Consumers\n(notably Etherpad) relied on this implicitly: during the window between \"DB\ninitialised\" and \"HTTP server listening\" nothing else holds the loop open, so\nwhen the cache-layer rewrite replaced that referenced timer with a\nlazily-armed, `.unref()`'d `setTimeout` (armed only while there are dirty\nkeys), a freshly-opened write-free Database stopped anchoring the loop — and\nthe consumer's process exits 0 *mid-startup*, before it can bind a port or\nserve traffic. This silently broke Etherpad's packaged (.deb/systemd) boot.\n\nThis adds a regression test for that contract. It must run in a SEPARATE\nprocess — a same-process test runner keeps its own loop alive and can never\nobserve the loop draining. The child opens a Database, goes idle, and unref's\nits own stdio so that ueberdb's flush machinery is the *only* thing that can\nkeep it alive; the parent asserts the child stays running rather than exiting\non its own. The child loads the TS source graph with no build step via the\nexisting benchmarks/register-ts.mjs hook.\n\nNOTE: this test is RED on current main — the regression is present. It is\nintentionally test-only (no fix) to lock in the contract. It goes green once\nthe cache layer restores a referenced keepalive (released on close()).\n\nCo-authored-by: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-16T11:53:59+01:00",
          "tree_id": "c70a2f0ff99312da39e557c643af04691e4bcb64",
          "url": "https://github.com/ether/ueberDB/commit/c6bc61139e44fccf2f38773113994052490c615b"
        },
        "date": 1781607296668,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cache / set",
            "value": 114905.41210030603,
            "unit": "ops/sec"
          },
          {
            "name": "cache / getHit",
            "value": 305113.25674410304,
            "unit": "ops/sec"
          },
          {
            "name": "cache / getMiss",
            "value": 672814.8185373205,
            "unit": "ops/sec"
          },
          {
            "name": "cache / remove",
            "value": 85062.96869604681,
            "unit": "ops/sec"
          },
          {
            "name": "cache / flush",
            "value": 537.9007049867561,
            "unit": "ops/sec"
          },
          {
            "name": "cache / flushBigCache",
            "value": 7403.111096392245,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / set",
            "value": 2322.603919945354,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / get",
            "value": 2713.4980734074393,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / findKeys",
            "value": 143.19361461009984,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / doBulk",
            "value": 261.5233506793266,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / remove",
            "value": 2874.430704556744,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / set",
            "value": 2730.4945090864608,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / get",
            "value": 4020.456787866507,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / findKeys",
            "value": 782.3176087713498,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / doBulk",
            "value": 308.39518915124575,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / remove",
            "value": 3233.2328573063633,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "40429738+samtv12345@users.noreply.github.com",
            "name": "SamTV12345",
            "username": "SamTV12345"
          },
          "committer": {
            "email": "40429738+samtv12345@users.noreply.github.com",
            "name": "SamTV12345",
            "username": "SamTV12345"
          },
          "distinct": true,
          "id": "1e3d457c2c0cb46834bde646408cd5894fed4bdd",
          "message": "fix: fixed event loop hanging",
          "timestamp": "2026-06-17T21:09:26+02:00",
          "tree_id": "ba3eb5e2f82dad505902718615cd132bb268cfc0",
          "url": "https://github.com/ether/ueberDB/commit/1e3d457c2c0cb46834bde646408cd5894fed4bdd"
        },
        "date": 1781723416323,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cache / set",
            "value": 114169.20034286722,
            "unit": "ops/sec"
          },
          {
            "name": "cache / getHit",
            "value": 280103.8907594857,
            "unit": "ops/sec"
          },
          {
            "name": "cache / getMiss",
            "value": 662246.6278247774,
            "unit": "ops/sec"
          },
          {
            "name": "cache / remove",
            "value": 93333.84067072734,
            "unit": "ops/sec"
          },
          {
            "name": "cache / flush",
            "value": 494.70415708979436,
            "unit": "ops/sec"
          },
          {
            "name": "cache / flushBigCache",
            "value": 7176.410740782969,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / set",
            "value": 2181.651965425077,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / get",
            "value": 2561.5442602913754,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / findKeys",
            "value": 137.41656444600278,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / doBulk",
            "value": 249.17164928403136,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / remove",
            "value": 2730.181295190531,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / set",
            "value": 2539.586565465335,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / get",
            "value": 3821.674530910215,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / findKeys",
            "value": 764.5046899867748,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / doBulk",
            "value": 299.5852541741314,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / remove",
            "value": 2763.810043335684,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "40429738+samtv12345@users.noreply.github.com",
            "name": "SamTV12345",
            "username": "SamTV12345"
          },
          "committer": {
            "email": "40429738+samtv12345@users.noreply.github.com",
            "name": "SamTV12345",
            "username": "SamTV12345"
          },
          "distinct": true,
          "id": "eb5d66cba93f8ffcdeb56f4b903471c5515c2f69",
          "message": "fix: fixed pnpm lockfile and dependabot",
          "timestamp": "2026-06-17T21:15:28+02:00",
          "tree_id": "8441b525a72e8ada7f9be0ed3c175e4aca3db779",
          "url": "https://github.com/ether/ueberDB/commit/eb5d66cba93f8ffcdeb56f4b903471c5515c2f69"
        },
        "date": 1781723797341,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cache / set",
            "value": 109449.96020197078,
            "unit": "ops/sec"
          },
          {
            "name": "cache / getHit",
            "value": 341569.1802339914,
            "unit": "ops/sec"
          },
          {
            "name": "cache / getMiss",
            "value": 625561.3293982227,
            "unit": "ops/sec"
          },
          {
            "name": "cache / remove",
            "value": 92183.01253028672,
            "unit": "ops/sec"
          },
          {
            "name": "cache / flush",
            "value": 570.9212648232841,
            "unit": "ops/sec"
          },
          {
            "name": "cache / flushBigCache",
            "value": 9291.163535128831,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / set",
            "value": 2886.781893512383,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / get",
            "value": 3895.9946780710693,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / findKeys",
            "value": 155.4706274884609,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / doBulk",
            "value": 406.632027239039,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / remove",
            "value": 4042.7581374695637,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / set",
            "value": 2567.5230569169275,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / get",
            "value": 6879.361787848668,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / findKeys",
            "value": 1041.5889993967244,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / doBulk",
            "value": 353.47978239034614,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / remove",
            "value": 3245.9133600792484,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "49275beea52ebbc2eeb40e363abb840626e49fe3",
          "message": "build(deps): bump actions/checkout from 6 to 7 (#1024)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 6 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-20T16:02:35+01:00",
          "tree_id": "349a3fbaae9468e201141368552f6fc75dd2ea33",
          "url": "https://github.com/ether/ueberDB/commit/49275beea52ebbc2eeb40e363abb840626e49fe3"
        },
        "date": 1781967929134,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cache / set",
            "value": 114419.5038241035,
            "unit": "ops/sec"
          },
          {
            "name": "cache / getHit",
            "value": 554004.8798021262,
            "unit": "ops/sec"
          },
          {
            "name": "cache / getMiss",
            "value": 1103149.8279084694,
            "unit": "ops/sec"
          },
          {
            "name": "cache / remove",
            "value": 75800.98948789926,
            "unit": "ops/sec"
          },
          {
            "name": "cache / flush",
            "value": 982.7171472779092,
            "unit": "ops/sec"
          },
          {
            "name": "cache / flushBigCache",
            "value": 14815.787025155394,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / set",
            "value": 4915.986854223499,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / get",
            "value": 5910.3835810156315,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / findKeys",
            "value": 245.84811405175049,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / doBulk",
            "value": 725.949244532648,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / remove",
            "value": 6270.039797457252,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / set",
            "value": 3581.472377489361,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / get",
            "value": 10851.606390533267,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / findKeys",
            "value": 2019.0508724517686,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / doBulk",
            "value": 448.5155096453889,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / remove",
            "value": 4929.320995891632,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ccb1785d977727deb6d33ccb6d2850643ca626b4",
          "message": "build(deps): bump actions/cache from 5 to 6 (#1029)\n\nBumps [actions/cache](https://github.com/actions/cache) from 5 to 6.\n- [Release notes](https://github.com/actions/cache/releases)\n- [Changelog](https://github.com/actions/cache/blob/main/RELEASES.md)\n- [Commits](https://github.com/actions/cache/compare/v5...v6)\n\n---\nupdated-dependencies:\n- dependency-name: actions/cache\n  dependency-version: '6'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-24T15:35:53+01:00",
          "tree_id": "210bda78f6d0db015bc4eed2f0e335466fb4d0d0",
          "url": "https://github.com/ether/ueberDB/commit/ccb1785d977727deb6d33ccb6d2850643ca626b4"
        },
        "date": 1782311808257,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cache / set",
            "value": 114868.91747532372,
            "unit": "ops/sec"
          },
          {
            "name": "cache / getHit",
            "value": 271503.13401294174,
            "unit": "ops/sec"
          },
          {
            "name": "cache / getMiss",
            "value": 646118.9261504032,
            "unit": "ops/sec"
          },
          {
            "name": "cache / remove",
            "value": 96724.07499746002,
            "unit": "ops/sec"
          },
          {
            "name": "cache / flush",
            "value": 458.5566461833612,
            "unit": "ops/sec"
          },
          {
            "name": "cache / flushBigCache",
            "value": 7279.2575739613585,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / set",
            "value": 2125.2962421541274,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / get",
            "value": 2525.7902129162653,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / findKeys",
            "value": 131.27654859346157,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / doBulk",
            "value": 249.63000639267895,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / remove",
            "value": 2659.0122460849666,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / set",
            "value": 2504.139934872994,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / get",
            "value": 3869.507651585508,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / findKeys",
            "value": 769.0425927288761,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / doBulk",
            "value": 291.7050098083691,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / remove",
            "value": 2758.9888802371993,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d4eb57bb19584b80eed3c738d120616e935e0d9d",
          "message": "build(deps-dev): bump @types/node from 25.9.3 to 26.1.0 (#1041)\n\nBumps [@types/node](https://github.com/DefinitelyTyped/DefinitelyTyped/tree/HEAD/types/node) from 25.9.3 to 26.1.0.\n- [Release notes](https://github.com/DefinitelyTyped/DefinitelyTyped/releases)\n- [Commits](https://github.com/DefinitelyTyped/DefinitelyTyped/commits/HEAD/types/node)\n\n---\nupdated-dependencies:\n- dependency-name: \"@types/node\"\n  dependency-version: 26.1.0\n  dependency-type: direct:development\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-07T21:34:21+02:00",
          "tree_id": "82840680d9f6558d1bf13c07c37fd8ece898d81d",
          "url": "https://github.com/ether/ueberDB/commit/d4eb57bb19584b80eed3c738d120616e935e0d9d"
        },
        "date": 1783452916412,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cache / set",
            "value": 114335.17139704397,
            "unit": "ops/sec"
          },
          {
            "name": "cache / getHit",
            "value": 289360.89290523453,
            "unit": "ops/sec"
          },
          {
            "name": "cache / getMiss",
            "value": 647360.9033705597,
            "unit": "ops/sec"
          },
          {
            "name": "cache / remove",
            "value": 91847.9608727595,
            "unit": "ops/sec"
          },
          {
            "name": "cache / flush",
            "value": 485.5409724778695,
            "unit": "ops/sec"
          },
          {
            "name": "cache / flushBigCache",
            "value": 7490.767903513517,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / set",
            "value": 2148.8197006125524,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / get",
            "value": 2553.3053120105574,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / findKeys",
            "value": 127.98973496727743,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / doBulk",
            "value": 240.36801033688923,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / remove",
            "value": 2650.689711062062,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / set",
            "value": 2571.092738505507,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / get",
            "value": 3619.102817173407,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / findKeys",
            "value": 741.794552580707,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / doBulk",
            "value": 286.2287199357283,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / remove",
            "value": 2763.494065033667,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0cfc2b9372e30722fc169945c482b5c50e8fca92",
          "message": "build(deps): bump pnpm/action-setup from 4 to 5 (#1078)\n\nBumps [pnpm/action-setup](https://github.com/pnpm/action-setup) from 4 to 5.\n- [Release notes](https://github.com/pnpm/action-setup/releases)\n- [Commits](https://github.com/pnpm/action-setup/compare/v4...v5)\n\n---\nupdated-dependencies:\n- dependency-name: pnpm/action-setup\n  dependency-version: '5'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-06T16:51:26+02:00",
          "tree_id": "73c370c4f8061146a036ed9f6214c4bc06b903c3",
          "url": "https://github.com/ether/ueberDB/commit/0cfc2b9372e30722fc169945c482b5c50e8fca92"
        },
        "date": 1791298338819,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cache / set",
            "value": 115035.0245040563,
            "unit": "ops/sec"
          },
          {
            "name": "cache / getHit",
            "value": 296602.7750305899,
            "unit": "ops/sec"
          },
          {
            "name": "cache / getMiss",
            "value": 656061.4174175579,
            "unit": "ops/sec"
          },
          {
            "name": "cache / remove",
            "value": 96352.6279385924,
            "unit": "ops/sec"
          },
          {
            "name": "cache / flush",
            "value": 529.7894394256175,
            "unit": "ops/sec"
          },
          {
            "name": "cache / flushBigCache",
            "value": 7344.020815766008,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / set",
            "value": 2403.1392820220512,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / get",
            "value": 2800.414041515956,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / findKeys",
            "value": 141.27736936380504,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / doBulk",
            "value": 362.82414789113784,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / remove",
            "value": 2953.2640170385844,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / set",
            "value": 2553.222074085522,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / get",
            "value": 3749.9769751419954,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / findKeys",
            "value": 802.6389234403132,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / doBulk",
            "value": 294.272377486622,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / remove",
            "value": 3011.2749632818873,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "john@mclear.co.uk",
            "name": "John McLear",
            "username": "JohnMcLear"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "158d6bf9b1c2f596371840d154a15890651cbbe6",
          "message": "fix(bench): run the benchmarks on vitest 5 (#1231)\n\nvitest 5 removed the top-level bench() and the --outputJson flag, so\nbench:ci failed. Benchmarks now run through the test context's bench(),\nresults come from the json reporter, and to-gab.mjs reads that shape.\nBenchmark names are unchanged, so the tracked history carries over.\n\n\nClaude-Session: https://claude.ai/code/session_01TcYAoDMav4BPPE9JrMtSvw\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-10T17:18:36Z",
          "tree_id": "96607fc478b64e54f8580e3dff357c778f39cd67",
          "url": "https://github.com/ether/ueberDB/commit/158d6bf9b1c2f596371840d154a15890651cbbe6"
        },
        "date": 1796923344664,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cache / set",
            "value": 57529.10823424242,
            "unit": "ops/sec"
          },
          {
            "name": "cache / getHit",
            "value": 311466.16388510406,
            "unit": "ops/sec"
          },
          {
            "name": "cache / getMiss",
            "value": 805949.4542209805,
            "unit": "ops/sec"
          },
          {
            "name": "cache / remove",
            "value": 36257.570997654046,
            "unit": "ops/sec"
          },
          {
            "name": "cache / flush",
            "value": 619.4535877372101,
            "unit": "ops/sec"
          },
          {
            "name": "cache / flushBigCache",
            "value": 11293.492357296433,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / set",
            "value": 2842.815742309153,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / get",
            "value": 3163.120556072457,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / findKeys",
            "value": 157.75584856019836,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / doBulk",
            "value": 415.15518975628044,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / remove",
            "value": 3299.6940215042955,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / set",
            "value": 2626.855507026506,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / get",
            "value": 3946.2912288385073,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / findKeys",
            "value": 779.4646242446469,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / doBulk",
            "value": 302.9989009922066,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / remove",
            "value": 2993.6073721285215,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "john@mclear.co.uk",
            "name": "John McLear",
            "username": "JohnMcLear"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1a73c23731338ce0369e273d9b934bbee4f6c5bb",
          "message": "docs: point findKeys link at the Etherpad docs (#1255)\n\nThe ueberDB wiki has been retired; its findKeys page now lives in the\nEtherpad development docs.\n\n\nClaude-Session: https://claude.ai/code/session_01TcYAoDMav4BPPE9JrMtSvw\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T16:56:21Z",
          "tree_id": "563def50884392354c771221c38d2accf32809f7",
          "url": "https://github.com/ether/ueberDB/commit/1a73c23731338ce0369e273d9b934bbee4f6c5bb"
        },
        "date": 1798736359563,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cache / set",
            "value": 84748.79923496528,
            "unit": "ops/sec"
          },
          {
            "name": "cache / getHit",
            "value": 542684.3446254951,
            "unit": "ops/sec"
          },
          {
            "name": "cache / getMiss",
            "value": 1199196.044710074,
            "unit": "ops/sec"
          },
          {
            "name": "cache / remove",
            "value": 89547.95757034562,
            "unit": "ops/sec"
          },
          {
            "name": "cache / flush",
            "value": 1086.1653595321852,
            "unit": "ops/sec"
          },
          {
            "name": "cache / flushBigCache",
            "value": 19434.291661376745,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / set",
            "value": 7104.982143824483,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / get",
            "value": 7906.814666065703,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / findKeys",
            "value": 245.40745051620868,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / doBulk",
            "value": 754.2176168104272,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / remove",
            "value": 8783.318592306256,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / set",
            "value": 4338.935900706987,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / get",
            "value": 10556.479059509846,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / findKeys",
            "value": 1664.4487629866028,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / doBulk",
            "value": 451.995717721276,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / remove",
            "value": 7360.9412910490655,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4e04c09100e8947f2d107548b8aba7d493eb3d6f",
          "message": "build(deps-dev): bump mongodb from 7.10.1 to 8.0.0 (#1248)\n\nBumps [mongodb](https://github.com/mongodb/node-mongodb-native) from 7.10.1 to 8.0.0.\n- [Release notes](https://github.com/mongodb/node-mongodb-native/releases)\n- [Changelog](https://github.com/mongodb/node-mongodb-native/blob/main/HISTORY.md)\n- [Commits](https://github.com/mongodb/node-mongodb-native/compare/v7.10.1...v8.0.0)\n\n---\nupdated-dependencies:\n- dependency-name: mongodb\n  dependency-version: 8.0.0\n  dependency-type: direct:development\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-31T17:00:29Z",
          "tree_id": "3f4f91be0596fa78ea936c685e545caad096ba11",
          "url": "https://github.com/ether/ueberDB/commit/4e04c09100e8947f2d107548b8aba7d493eb3d6f"
        },
        "date": 1798737136449,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cache / set",
            "value": 75980.52347355551,
            "unit": "ops/sec"
          },
          {
            "name": "cache / getHit",
            "value": 473130.2878814868,
            "unit": "ops/sec"
          },
          {
            "name": "cache / getMiss",
            "value": 1057467.8656527663,
            "unit": "ops/sec"
          },
          {
            "name": "cache / remove",
            "value": 77913.60812163964,
            "unit": "ops/sec"
          },
          {
            "name": "cache / flush",
            "value": 728.9339338216478,
            "unit": "ops/sec"
          },
          {
            "name": "cache / flushBigCache",
            "value": 14471.18588348276,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / set",
            "value": 7308.626177437056,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / get",
            "value": 8319.537485209607,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / findKeys",
            "value": 222.0016275201882,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / doBulk",
            "value": 505.22107489301646,
            "unit": "ops/sec"
          },
          {
            "name": "mongodb / remove",
            "value": 9172.942188032519,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / set",
            "value": 6577.926832419458,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / get",
            "value": 14980.533920921083,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / findKeys",
            "value": 1405.841916195044,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / doBulk",
            "value": 727.8454917974351,
            "unit": "ops/sec"
          },
          {
            "name": "postgres / remove",
            "value": 15032.792235805124,
            "unit": "ops/sec"
          }
        ]
      }
    ]
  }
}