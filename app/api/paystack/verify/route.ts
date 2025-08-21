import { type NextRequest, NextResponse } from "next/server"
import { PaystackService } from "@/lib/paystack"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const reference = searchParams.get("reference")

    if (!reference) {
      return NextResponse.json({ success: false, message: "Reference is required" }, { status: 400 })
    }

    const response = await PaystackService.verifyTransaction(reference)

    if (response.status) {
      const { data } = response

      return NextResponse.json({
        success: true,
        data: {
          reference: data.reference,
          amount: data.amount,
          status: data.status,
          gateway_response: data.gateway_response,
          paid_at: data.paid_at,
          customer: data.customer,
          channel: data.channel,
        },
        message: "Transaction verified successfully",
      })
    } else {
      return NextResponse.json({ success: false, message: response.message }, { status: 400 })
    }
  } catch (error) {
    console.error("Verify payment error:", error)
    return NextResponse.json({ success: false, message: "Internal server error" }, { status: 500 })
  }
}
