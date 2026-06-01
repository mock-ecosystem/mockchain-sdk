export class Wallet {
  readonly address: string;
  private readonly privateKey: string;

  private constructor(privateKey: string, address: string) {
    this.privateKey = privateKey;
    this.address = address;
  }

  static fromPrivateKey(key: string): Wallet {
    if (!/^0x[0-9a-fA-F]{8,}$/.test(key)) {
      throw new TypeError("Wallet.fromPrivateKey(key): key must be a 0x-prefixed hex string");
    }
    const address = "0xAAA" + key.slice(2).padEnd(37, "0").slice(0, 37);
    return new Wallet(key, address);
  }

  sign(data: string): string {
    return `0xsig:${this.privateKey.slice(2, 10)}:${data}`;
  }
}
