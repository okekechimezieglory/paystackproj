import { type NextRequest, NextResponse } from "next/server"
import { PaystackService } from "@/lib/paystack"
import type { WebhookEvent } from "@/types/paystack"

export async function POST(request: NextRequest) {
  try {
    const body = await request.text()
    const signature = request.headers.get("x-paystack-signature")

    if (!signature) {
      return NextResponse.json({ message: "No signature provided" }, { status: 400 })
    }

    // Verify webhook signature
    const isValid = PaystackService.verifyWebhookSignature(body, signature)

    if (!isValid) {
      return NextResponse.json({ message: "Invalid signature" }, { status: 400 })
    }

    const event: WebhookEvent = JSON.parse(body)

    // Handle different event types
    switch (event.event) {
      case "charge.success":
        console.log("Payment successful:", {
          reference: event.data.reference,
          amount: event.data.amount,
          customer: event.data.customer.email,
          status: event.data.status,
        })

        // 1. Update database
        // 2. Send confirmation email
        // 3. Fulfill the order
        // 4. Update user account

        break

      case "charge.failed":
        console.log("Payment failed:", {
          reference: event.data.reference,
          customer: event.data.customer.email,
          gateway_response: event.data.gateway_response,
        })

        // Handle failed payment
        break

      default:
        console.log("Unhandled webhook event:", event.event)
    }

    return NextResponse.json({ message: "Webhook processed successfully" })
  } catch (error) {
    console.error("Webhook processing error:", error)
    return NextResponse.json({ message: "Webhook processing failed" }, { status: 500 })
  }
}
