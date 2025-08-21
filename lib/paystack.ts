import crypto from "crypto"
import type { PaystackInitializeRequest, PaystackInitializeResponse, PaystackVerifyResponse } from "@/types/paystack"

const PAYSTACK_SECRET_KEY = process.env.PAYSTACK_SECRET_KEY!
const PAYSTACK_BASE_URL = "https://api.paystack.co"

export class PaystackService {
  private static headers = {
    Authorization: `Bearer ${PAYSTACK_SECRET_KEY}`,
    "Content-Type": "application/json",
  }

  static async initializeTransaction(data: PaystackInitializeRequest): Promise<PaystackInitializeResponse> {
    const response = await fetch(`${PAYSTACK_BASE_URL}/transaction/initialize`, {
      method: "POST",
      headers: this.headers,
      body: JSON.stringify({
        ...data,
        callback_url: `${process.env.NEXT_PUBLIC_BASE_URL}/verify`,
      }),
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    return response.json()
  }

  static async verifyTransaction(reference: string): Promise<PaystackVerifyResponse> {
    const response = await fetch(`${PAYSTACK_BASE_URL}/transaction/verify/${reference}`, {
      method: "GET",
      headers: this.headers,
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    return response.json()
  }

  static verifyWebhookSignature(payload: string, signature: string): boolean {
    const hash = crypto.createHmac("sha512", PAYSTACK_SECRET_KEY).update(payload, "utf8").digest("hex")

    return hash === signature
  }

  static generateReference(): string {
    return `ref_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }
}
