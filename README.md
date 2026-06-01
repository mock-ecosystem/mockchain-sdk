# MockChain SDK — versions

Two versions live side-by-side so [release-diff](../../skills/stages/2-release-diff/SKILL.md) can compare real source, not a fabricated diff.

| Version  | Location                  | Notes                                                 |
|----------|---------------------------|-------------------------------------------------------|
| `1.0.0`  | [v1.0.0/](v1.0.0/)        | Baseline. Positional args on `connect` and `sendTransaction`. |
| `1.1.0`  | [v1.1.0/](v1.1.0/)        | Breaking: options-object args. Adds `getBlockNumber`. See [CHANGELOG](v1.1.0/CHANGELOG.md). |

Both versions include a built-in deterministic mock RPC ([v1.0.0 mock-rpc.ts](v1.0.0/src/mock-rpc.ts), [v1.1.0 mock-rpc.ts](v1.1.0/src/mock-rpc.ts)), so examples run fully offline.
