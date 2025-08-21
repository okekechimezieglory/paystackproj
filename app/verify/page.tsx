"use client"

import { useEffect, useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, XCircle, Loader2 } from "lucide-react"

export default function VerifyPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [verificationResult, setVerificationResult] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const reference = searchParams.get("reference")

    if (!reference) {
      setError("No payment reference found")
      setLoading(false)
      return
    }

    verifyPayment(reference)
  }, [searchParams])

  const verifyPayment = async (reference: string) => {
    try {
      const response = await fetch(`/api/paystack/verify?reference=${reference}`)
      const data = await response.json()

      if (data.success) {
        setVerificationResult(data.data)
      } else {
        setError(data.message || "Payment verification failed")
      }
    } catch (err) {
      setError("Network error during verification")
    } finally {
      setLoading(false)
    }
  }

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
    }).format(amount / 100) // Convert from kobo to naira
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6">
            <div className="text-center">
              <Loader2 className="h-12 w-12 animate-spin mx-auto mb-4 text-blue-600" />
              <h2 className="text-xl font-semibold mb-2">Verifying Payment</h2>
              <p className="text-gray-600 dark:text-gray-300">Please wait while we confirm your payment...</p>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-xl">
        <CardHeader className="text-center">
          {verificationResult?.status === "success" ? (
            <>
              <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
              <CardTitle className="text-green-600">Payment Successful!</CardTitle>
            </>
          ) : (
            <>
              <XCircle className="h-16 w-16 text-red-600 mx-auto mb-4" />
              <CardTitle className="text-red-600">Payment Failed</CardTitle>
            </>
          )}
        </CardHeader>
        <CardContent className="space-y-4">
          {verificationResult ? (
            <>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="font-medium">Reference:</span>
                  <span className="text-sm font-mono">{verificationResult.reference}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Amount:</span>
                  <span>{formatAmount(verificationResult.amount)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Status:</span>
                  <span
                    className={`capitalize ${
                      verificationResult.status === "success" ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {verificationResult.status}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Channel:</span>
                  <span className="capitalize">{verificationResult.channel}</span>
                </div>
                {verificationResult.gateway_response && (
                  <div className="flex justify-between">
                    <span className="font-medium">Response:</span>
                    <span className="text-sm">{verificationResult.gateway_response}</span>
                  </div>
                )}
              </div>

              {verificationResult.status === "success" && (
                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                  <p className="text-green-800 dark:text-green-200 text-sm">
                    Your payment has been processed successfully. You should receive a confirmation email shortly.
                  </p>
                </div>
              )}
            </>
          ) : (
            <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
              <p className="text-red-800 dark:text-red-200 text-sm">
                {error || "Unable to verify payment. Please contact support."}
              </p>
            </div>
          )}

          <Button onClick={() => router.push("/")} className="w-full">
            Back to Home
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
