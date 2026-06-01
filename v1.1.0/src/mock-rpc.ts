// Deterministic in-process RPC. No network. No randomness.
// Used so examples run offline in the sandbox.

type Account = { balance: bigint; nonce: number };

const ledger = new Map<string, Account>([
  ["0xAAA0000000000000000000000000000000000001", { balance: 1_000_000_000_000_000_000n, nonce: 0 }],
  ["0xAAA0000000000000000000000000000000000002", { balance: 500_000_000_000_000_000n, nonce: 0 }],
]);

let block = 100;

export function rpcCall(method: string, params: unknown[]): unknown {
  switch (method) {
    case "getBalance": {
      const addr = params[0] as string;
      return ledger.get(addr)?.balance ?? 0n;
    }
    case "sendTransaction": {
      const { from, to, amount } = params[0] as { from: string; to: string; amount: bigint };
      const fromAcc = ledger.get(from);
      if (!fromAcc) throw new Error(`unknown sender ${from}`);
      if (fromAcc.balance < amount) throw new Error("insufficient balance");
      fromAcc.balance -= amount;
      fromAcc.nonce += 1;
      const toAcc = ledger.get(to) ?? { balance: 0n, nonce: 0 };
      toAcc.balance += amount;
      ledger.set(to, toAcc);
      block += 1;
      const hash = `0xtx${fromAcc.nonce.toString(16).padStart(64, "0")}`;
      return hash;
    }
    case "getBlockNumber": {
      return block;
    }
    default:
      throw new Error(`unknown rpc method: ${method}`);
  }
}
