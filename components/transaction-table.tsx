"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle, CheckCircle2 } from "lucide-react"

export default function TransactionTable({ transactions }: { transactions: any[] }) {
  if (transactions.length === 0) {
    return (
      <Card className="border-slate-700 bg-slate-800/50">
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
          <CardDescription>No transactions analyzed yet</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-slate-400 text-center py-8">Analyze transactions to see them here</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-slate-700 bg-slate-800/50">
      <CardHeader>
        <CardTitle>Recent Transactions</CardTitle>
        <CardDescription>Latest analyzed transactions</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-3 px-4 font-medium text-slate-300">Status</th>
                <th className="text-left py-3 px-4 font-medium text-slate-300">Amount</th>
                <th className="text-left py-3 px-4 font-medium text-slate-300">Type</th>
                <th className="text-left py-3 px-4 font-medium text-slate-300">Probability</th>
                <th className="text-left py-3 px-4 font-medium text-slate-300">Time</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx, index) => (
                <tr key={index} className="border-b border-slate-700 hover:bg-slate-700/30 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      {tx.is_fraud ? (
                        <>
                          <AlertCircle className="w-4 h-4 text-red-500" />
                          <span className="text-red-500">Fraud</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                          <span className="text-green-500">Safe</span>
                        </>
                      )}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-white">₹{tx.amount?.toFixed(2)}</td>
                  <td className="py-3 px-4 text-slate-300">{tx.transaction_type}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-slate-700 rounded-full h-1.5">
                        <div
                          className={`h-1.5 rounded-full ${tx.is_fraud ? "bg-red-500" : "bg-green-500"}`}
                          style={{ width: `${(tx.fraud_probability || 0) * 100}%` }}
                        />
                      </div>
                      <span className="text-xs text-slate-400">{((tx.fraud_probability || 0) * 100).toFixed(1)}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-slate-400">{new Date(tx.timestamp).toLocaleTimeString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
