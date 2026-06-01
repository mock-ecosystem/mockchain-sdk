import { rpcCall } from "./mock-rpc.js";

export interface ConnectOptions {
  rpcUrl: string;
  timeout?: number;
}

export interface TransactionInput {
  to: string;
  amount: bigint;
  gasLimit?: bigint;
}

export class Client {
  readonly rpcUrl: string;
  readonly timeout: number;

  private constructor(rpcUrl: string, timeout: number) {
    this.rpcUrl = rpcUrl;
    this.timeout = timeout;
  }

  // BREAKING vs 1.0.0: positional rpcUrl -> options object.
  static connect(options: ConnectOptions): Client {
    if (!options || typeof options !== "object" || typeof options.rpcUrl !== "string") {
      throw new TypeError(
        "Client.connect(options): options.rpcUrl must be a non-empty string. " +
          "Note: as of 1.1.0, connect() takes an options object — positional rpcUrl is no longer supported."
      );
    }
    return new Client(options.rpcUrl, options.timeout ?? 30_000);
  }

  async getBalance(address: string): Promise<bigint> {
    return rpcCall("getBalance", [address]) as bigint;
  }

  // BREAKING vs 1.0.0: positional (to, amount) -> single tx object.
  async sendTransaction(tx: TransactionInput): Promise<string> {
    if (!tx || typeof tx !== "object" || typeof tx.to !== "string" || typeof tx.amount !== "bigint") {
      throw new TypeError(
        "Client.sendTransaction(tx): tx must be { to: string, amount: bigint, gasLimit?: bigint }. " +
          "Note: as of 1.1.0, sendTransaction() takes a single object — positional args are no longer supported."
      );
    }
    return rpcCall("sendTransaction", [
      { from: "0xAAA0000000000000000000000000000000000001", to: tx.to, amount: tx.amount },
    ]) as string;
  }

  // ADDED in 1.1.0.
  async getBlockNumber(): Promise<number> {
    return rpcCall("getBlockNumber", []) as number;
  }
}
