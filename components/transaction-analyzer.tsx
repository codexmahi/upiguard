"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertCircle, CheckCircle2, Loader2, Info } from "lucide-react"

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

export default function TransactionAnalyzer({ onTransactionAnalyzed }: { onTransactionAnalyzed: (tx: any) => void }) {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [formData, setFormData] = useState<TransactionData>({
    transaction_frequency: 1,
    transaction_amount_deviation: 0,
    days_since_last_transaction: 0,
    amount: 100,
    transaction_type: "Bank Transfer",
    payment_gateway: "Dummy Bank",
    device_os: "iOS",
    transaction_channel: "In-store",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target

    if (
      ["amount", "transaction_frequency", "days_since_last_transaction", "transaction_amount_deviation"].includes(name)
    ) {
      // Allow empty string or valid numbers (including decimals and negative)
      if (value === "" || !isNaN(Number(value))) {
        setFormData((prev) => ({
          ...prev,
          [name]: value === "" ? 0 : Number(value),
        }))
      }
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }))
    }
  }

  const handleAnalyze = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })
      const data = await response.json()
      setResult(data)
      onTransactionAnalyzed({ ...formData, ...data, timestamp: new Date().toISOString() })
    } catch (error) {
      console.error("Error:", error)
      setResult({ error: "Failed to analyze transaction" })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid gap-6">
      <Card className="border-slate-700 bg-slate-800/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-xl">Analyze Transaction</CardTitle>
          <CardDescription>Enter transaction details to check for fraud risk</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Transaction Amount Section */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                Transaction Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Amount (₹)</label>
                  <input
                    type="text"
                    name="amount"
                    value={formData.amount}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    placeholder="100"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Transaction Type</label>
                  <select
                    name="transaction_type"
                    value={formData.transaction_type}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  >
                    <option>Bank Transfer</option>
                    <option>Card Payment</option>
                    <option>Wallet Transfer</option>
                    <option>Bill Payment</option>
                  </select>
                </div>
              </div>
            </div>

            {/* User Behavior Section */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-500"></span>
                User Behavior
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Transaction Frequency</label>
                  <input
                    type="text"
                    name="transaction_frequency"
                    value={formData.transaction_frequency}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    placeholder="1"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Days Since Last Transaction</label>
                  <input
                    type="text"
                    name="days_since_last_transaction"
                    value={formData.days_since_last_transaction}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Amount Deviation (%)</label>
                  <input
                    type="text"
                    name="transaction_amount_deviation"
                    value={formData.transaction_amount_deviation}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    placeholder="0"
                  />
                </div>
              </div>
            </div>

            {/* Device & Channel Section */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                Device & Channel
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Device OS</label>
                  <select
                    name="device_os"
                    value={formData.device_os}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  >
                    <option>iOS</option>
                    <option>Android</option>
                    <option>Windows</option>
                    <option>macOS</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Transaction Channel</label>
                  <select
                    name="transaction_channel"
                    value={formData.transaction_channel}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  >
                    <option>In-store</option>
                    <option>Online</option>
                    <option>Mobile App</option>
                    <option>ATM</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Payment Gateway</label>
                  <select
                    name="payment_gateway"
                    value={formData.payment_gateway}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  >
                    <option>Dummy Bank</option>
                    <option>HDFC</option>
                    <option>ICICI</option>
                    <option>Axis</option>
                  </select>
                </div>
              </div>
            </div>

            <Button
              onClick={handleAnalyze}
              disabled={loading}
              className="w-full mt-6 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold py-2 rounded-lg transition-all shadow-lg hover:shadow-xl"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                "Analyze Transaction"
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {result && (
        <Card
          className={`border-2 transition-all ${result.is_fraud ? "border-red-500 bg-red-950/20" : "border-green-500 bg-green-950/20"}`}
        >
          <CardHeader>
            <div className="flex items-center gap-3">
              {result.is_fraud ? (
                <div className="w-12 h-12 rounded-lg bg-red-500/20 flex items-center justify-center">
                  <AlertCircle className="w-6 h-6 text-red-500" />
                </div>
              ) : (
                <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-green-500" />
                </div>
              )}
              <div>
                <CardTitle className={result.is_fraud ? "text-red-500" : "text-green-500"}>
                  {result.is_fraud ? "Fraud Detected" : "Transaction Safe"}
                </CardTitle>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-slate-300">Fraud Probability:</span>
                <span className="text-2xl font-bold">{(result.fraud_probability * 100).toFixed(2)}%</span>
              </div>
              <div className="space-y-2">
                <div className="w-full bg-slate-700 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full transition-all duration-500 ${result.is_fraud ? "bg-gradient-to-r from-red-500 to-orange-500" : "bg-gradient-to-r from-green-500 to-emerald-500"}`}
                    style={{ width: `${result.fraud_probability * 100}%` }}
                  />
                </div>
              </div>
              <div className="mt-4 p-3 rounded-lg bg-slate-700/50 border border-slate-600 flex gap-3">
                <Info className="w-5 h-5 text-slate-400 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-slate-300">
                  {result.is_fraud
                    ? "This transaction shows signs of fraudulent activity. Please verify the transaction details and contact your bank if you did not authorize this transaction."
                    : "This transaction appears to be legitimate based on the analysis. Your transaction is safe to proceed."}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
