import { type NextRequest, NextResponse } from "next/server"

interface TransactionData {
  transaction_frequency: number
  transaction_amount_deviation: number
  days_since_last_transaction: number
  amount: number
  transaction_type: string
  payment_gateway: string
  device_os: string
  transaction_channel: string
}

function predictFraud(data: TransactionData): { is_fraud: boolean; fraud_probability: number } {
  let fraudScore = 0
  let maxScore = 0

  // Factor 1: Transaction frequency (lower frequency = higher risk)
  if (data.transaction_frequency < 2) {
    fraudScore += 30 // Very infrequent = very high risk
  } else if (data.transaction_frequency < 5) {
    fraudScore += 20 // Infrequent = high risk
  } else if (data.transaction_frequency < 10) {
    fraudScore += 10 // Moderate frequency = moderate risk
  }
  maxScore += 30

  // Factor 2: Amount deviation (higher deviation = higher risk)
  if (data.transaction_amount_deviation > 100) {
    fraudScore += 35 // Huge deviation = very high risk
  } else if (data.transaction_amount_deviation > 50) {
    fraudScore += 25 // Large deviation = high risk
  } else if (data.transaction_amount_deviation > 20) {
    fraudScore += 12 // Moderate deviation = moderate risk
  }
  maxScore += 35

  // Factor 3: Days since last transaction (very long gap = higher risk)
  if (data.days_since_last_transaction >= 90) {
    fraudScore += 25 // Very long gap = very high risk
  } else if (data.days_since_last_transaction >= 30) {
    fraudScore += 15 // Long gap = high risk
  } else if (data.days_since_last_transaction >= 14) {
    fraudScore += 8 // Moderate gap = moderate risk
  }
  maxScore += 25

  // Factor 4: Transaction amount (very high amounts = higher risk)
  if (data.amount >= 100000) {
    fraudScore += 20 // Very high amount = very high risk
  } else if (data.amount >= 50000) {
    fraudScore += 15 // High amount = high risk
  } else if (data.amount >= 10000) {
    fraudScore += 8 // Moderate amount = moderate risk
  }
  maxScore += 20

  // Factor 5: Transaction type (certain types are riskier)
  const riskyTransactionTypes = ["Card Payment", "Wallet Transfer"]
  if (riskyTransactionTypes.includes(data.transaction_type)) {
    fraudScore += 8
  }
  maxScore += 8

  // Factor 6: Device OS (certain OS patterns might indicate fraud)
  const riskyDeviceOS = ["Windows"]
  if (riskyDeviceOS.includes(data.device_os)) {
    fraudScore += 5
  }
  maxScore += 5

  // Factor 7: Transaction channel (online transactions are riskier)
  if (data.transaction_channel === "Online") {
    fraudScore += 7
  }
  maxScore += 7

  // Calculate fraud probability (0-1)
  const fraudProbability = fraudScore / maxScore

  // Fraud threshold: if probability > 0.5, mark as fraud
  const isFraud = fraudProbability > 0.5

  return {
    is_fraud: isFraud,
    fraud_probability: fraudProbability,
  }
}

export async function POST(request: NextRequest) {
  try {
    const data: TransactionData = await request.json()

    // Validate required fields
    if (
      data.transaction_frequency === undefined ||
      data.transaction_amount_deviation === undefined ||
      data.days_since_last_transaction === undefined ||
      data.amount === undefined ||
      !data.transaction_type ||
      !data.payment_gateway ||
      !data.device_os ||
      !data.transaction_channel
    ) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Get fraud prediction
    const prediction = predictFraud(data)

    return NextResponse.json(prediction)
  } catch (error) {
    console.error("Prediction error:", error)
    return NextResponse.json({ error: "Failed to process prediction" }, { status: 500 })
  }
}
