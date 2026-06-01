# Changelog

## 1.1.0 — 2026-05-20

### Breaking changes
- **`Client.connect`** now takes an options object instead of a positional `rpcUrl` string.
  - Before: `Client.connect("https://rpc.example")`
  - After: `Client.connect({ rpcUrl: "https://rpc.example", timeout: 5000 })`
- **`Client.sendTransaction`** now takes a single transaction object instead of positional `(to, amount)`.
  - Before: `client.sendTransaction("0xTO", 1n)`
  - After: `client.sendTransaction({ to: "0xTO", amount: 1n, gasLimit: 21000n })`

### Added
- `Client.getBlockNumber(): Promise<number>` — returns the current head block number.

### Unchanged
- `Wallet.fromPrivateKey(key)` and `wallet.sign(data)` keep the same signatures.

## 1.0.0 — 2026-04-01
Initial public release. `Client.connect`, `Client.getBalance`, `Client.sendTransaction`, and the `Wallet` class.
