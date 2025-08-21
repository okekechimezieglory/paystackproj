import { type NextRequest, NextResponse } from "next/server"
import { PaystackService } from "@/lib/paystack"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, amount, firstName, lastName } = body

    // Validate required fields
    if (!email || !amount) {
      return NextResponse.json({ success: false, message: "Email and amount are required" }, { status: 400 })
    }

    // Validate amount
    if (amount < 100) {
      // Minimum 1 NGN (100 kobo)
      return NextResponse.json({ success: false, message: "Amount must be at least 1 NGN" }, { status: 400 })
    }

    const reference = PaystackService.generateReference()

    const initializeData = {
      email,
      amount: Math.round(amount),
      reference,
      firstName,
      lastName,
    }

    const response = await PaystackService.initializeTransaction(initializeData)

    if (response.status) {
      return NextResponse.json({
        success: true,
        data: response.data,
        message: "Transaction initialized successfully",
      })
    } else {
      return NextResponse.json({ success: false, message: response.message }, { status: 400 })
    }
  } catch (error) {
    console.error("Initialize payment error:", error)
    return NextResponse.json({ success: false, message: "Internal server error" }, { status: 500 })
  }
}
