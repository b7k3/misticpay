import { CryptoCashOutResponse } from "./types";
import axios from "axios";

interface CryptoCashOutParams {
  amount: number;
  wallet: string;
  projectWebhook?: string;
}

export class Crypto {
  private config: { client_id: string; client_secret: string; apiBase: string; };

  constructor(config: { client_id: string; client_secret: string; apiBase: string; }) {
    this.config = config;
  }

  
  public async cashOut(params: CryptoCashOutParams): Promise<CryptoCashOutResponse> {

      const { amount, wallet, projectWebhook } = params;

    try {
      const response = await axios.post(`${this.config.apiBase}/crypto/withdraw-api`, { amount, wallet, projectWebhook }, {
        headers: {
          "Content-Type": "application/json",
           "ci": this.config.client_id,
           "cs": this.config.client_secret
        }
      });


      return { ...response.data };
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        return error.response.data;
      } else {
        throw new Error("An unexpected error occurred");
      }
    }
  }




}