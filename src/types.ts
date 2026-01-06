export interface PixCashInResponse {
  "message": string,
  "data": {
    "transactionId": string,
    "payer": {
      "name": string,
      "document": string
    },
    "transactionFee": number,
    "transactionType": string,
    "transactionMethod": string,
    "transactionAmount": number,
    "transactionState": string,
    "qrCodeBase64": string,
    "qrcodeUrl": string,
    "copyPaste": string
  }
}

export interface PixCashOutResponse {
"message": string,
  "data": {
    "jobId": string,
    "transactionId": number,
    "status": string,
    "message": string
  }
}

export interface AccountBalanceResponse {
 "message": string,
  "data": {
    "balance": number
  }
}

export interface CryptoCashOutResponse {
 "message": string,
  "data": {
    "jobId": string,
    "transactionId": number,
    "status": string,
    "message": string
  }
}

export interface PixStatusResponse {
 "message": string,
  "transaction": {
    "transactionId": string,
    "value": number,
    "fee": number,
    "transactionState": string,
    "transactionType": string,
    "transactionMethod": string,
    "createdAt": string,
    "updatedAt": string
  }
}