import { Account } from "./account";
import { Crypto } from "./crypto";
import { Pix } from "./pix";

export interface MisticConfig {
  client_id: string;
  client_secret: string;
}

class InternalConfig {
  public client_id: string;
  public client_secret: string;
  public apiBase: string;

  constructor(config: MisticConfig) {
    this.client_id = config.client_id;
    this.client_secret = config.client_secret;
    this.apiBase = "https://api.misticpay.com/api";
  }
}

export class MisticPay {
  private config: InternalConfig;
  public pix: Pix;
  public account: Account;
  public crypto: Crypto;

  constructor(config: MisticConfig) {
    if (!config.client_id || !config.client_secret) {
      throw new Error("client_id and client_secret are required");
    }

    this.config = new InternalConfig(config);
    this.pix = new Pix(this.config);
    this.account = new Account(this.config);
    this.crypto = new Crypto(this.config);

  }
}