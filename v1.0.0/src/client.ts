import { rpcCall } from "./mock-rpc.js";

export class Client {
  readonly rpcUrl: string;

  private constructor(rpcUrl: string) {
    this.rpcUrl = rpcUrl;
  }

  static connect(rpcUrl: string): Client {
    if (!rpcUrl || typeof rpcUrl !== "string") {
      throw new TypeError("Client.connect(rpcUrl): rpcUrl must be a non-empty string");
    }
    return new Client(rpcUrl);
  }

  async getBalance(address: string): Promise<bigint> {
    return rpcCall("getBalance", [address]) as bigint;
  }

  async sendTransaction(to: string, amount: bigint): Promise<string> {
    return rpcCall("sendTransaction", [
      { from: "0xAAA0000000000000000000000000000000000001", to, amount },
    ]) as string;
  }
}
