import { AccountBalanceResponse } from "./types";
import axios from "axios";


export class Account {
  private config: { client_id: string; client_secret: string; apiBase: string; };

  constructor(config: { client_id: string; client_secret: string; apiBase: string; }) {
    this.config = config;
  }

  
  public async balance(): Promise<AccountBalanceResponse> {

    try {
      const response = await axios.get(`${this.config.apiBase}/users/balance`, {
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