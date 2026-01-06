import { PixCashInResponse, PixCashOutResponse, PixStatusResponse } from "./types";
import axios from "axios";

interface PixCashInParams {
  amount: number;
  payerName: string;
  payerDocument: string;
  transactionId: string;
  description: string;
  projectWebhook?: string;
  splitUser?: string;
  splitTax?: number;
}

interface PixCashOutParams {
  amount: number;
  pixKey: string;
  pixKeyType: "CPF" | "CNPJ" | "EMAIL" | "TELEFONE" | "CHAVE_ALEATORIA";
  description: string;
  projectWebhook?: string;
}

interface PixStatusParams {
  transactionId: string;
}

export class Pix {
  private config: { client_id: string; client_secret: string; apiBase: string; };

  constructor(config: { client_id: string; client_secret: string; apiBase: string; }) {
    this.config = config;
  }

   public async status(params: PixStatusParams): Promise<PixStatusResponse> {
    const { transactionId } = params;

    try {
      const response = await axios.post(`${this.config.apiBase}/transactions/check`, { transactionId }, {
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

    public async cashOut(params: PixCashOutParams): Promise<PixCashOutResponse> {
    const { amount, pixKey, pixKeyType, description, projectWebhook } = params;

    try {
      const response = await axios.post(`${this.config.apiBase}/transactions/withdraw`, { amount, pixKey, pixKeyType, description, projectWebhook }, {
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

  public async cashIn(params: PixCashInParams): Promise<PixCashInResponse> {
    const { amount, payerName, payerDocument, transactionId, description, projectWebhook, splitUser, splitTax } = params;

    try {
      const response = await axios.post(`${this.config.apiBase}/transactions/create`, { amount, payerName, payerDocument, transactionId, description, projectWebhook, splitUser, splitTax }, {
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