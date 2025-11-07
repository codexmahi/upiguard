"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

export default function AnalyticsCharts({ transactions }: { transactions: any[] }) {
  // Prepare data for fraud by transaction type
  const fraudByType = transactions.reduce(
    (acc, tx) => {
      const existing = acc.find((item) => item.type === tx.transaction_type)
      if (existing) {
        existing.fraud += tx.is_fraud ? 1 : 0
        existing.safe += tx.is_fraud ? 0 : 1
        existing.total += 1
      } else {
        acc.push({
          type: tx.transaction_type,
          fraud: tx.is_fraud ? 1 : 0,
          safe: tx.is_fraud ? 0 : 1,
          total: 1,
        })
      }
      return acc
    },
    [] as Array<{ type: string; fraud: number; safe: number; total: number }>,
  )

  // Prepare data for fraud by device OS
  const fraudByOS = transactions.reduce(
    (acc, tx) => {
      const existing = acc.find((item) => item.os === tx.device_os)
      if (existing) {
        existing.fraud += tx.is_fraud ? 1 : 0
        existing.safe += tx.is_fraud ? 0 : 1
      } else {
        acc.push({
          os: tx.device_os,
          fraud: tx.is_fraud ? 1 : 0,
          safe: tx.is_fraud ? 0 : 1,
        })
      }
      return acc
    },
    [] as Array<{ os: string; fraud: number; safe: number }>,
  )

  // Prepare data for fraud by payment gateway
  const fraudByGateway = transactions.reduce(
    (acc, tx) => {
      const existing = acc.find((item) => item.gateway === tx.payment_gateway)
      if (existing) {
        existing.fraud += tx.is_fraud ? 1 : 0
        existing.safe += tx.is_fraud ? 0 : 1
      } else {
        acc.push({
          gateway: tx.payment_gateway,
          fraud: tx.is_fraud ? 1 : 0,
          safe: tx.is_fraud ? 0 : 1,
        })
      }
      return acc
    },
    [] as Array<{ gateway: string; fraud: number; safe: number }>,
  )

  // Prepare data for fraud probability distribution
  const probabilityDistribution = transactions.reduce(
    (acc, tx) => {
      const bucket = Math.floor((tx.fraud_probability || 0) * 10) * 10
      const existing = acc.find((item) => item.range === `${bucket}-${bucket + 10}%`)
      if (existing) {
        existing.count += 1
      } else {
        acc.push({
          range: `${bucket}-${bucket + 10}%`,
          count: 1,
        })
      }
      return acc
    },
    [] as Array<{ range: string; count: number }>,
  )

  // Prepare data for transaction amount distribution
  const amountDistribution = transactions.reduce(
    (acc, tx) => {
      let bucket = "0-10K"
      if (tx.amount >= 10000 && tx.amount < 50000) bucket = "10K-50K"
      else if (tx.amount >= 50000 && tx.amount < 100000) bucket = "50K-100K"
      else if (tx.amount >= 100000) bucket = "100K+"

      const existing = acc.find((item) => item.range === bucket)
      if (existing) {
        existing.fraud += tx.is_fraud ? 1 : 0
        existing.safe += tx.is_fraud ? 0 : 1
      } else {
        acc.push({
          range: bucket,
          fraud: tx.is_fraud ? 1 : 0,
          safe: tx.is_fraud ? 0 : 1,
        })
      }
      return acc
    },
    [] as Array<{ range: string; fraud: number; safe: number }>,
  )

  const COLORS = ["#ef4444", "#22c55e"]

  return (
    <div className="grid gap-6">
      {/* Fraud by Transaction Type */}
      {fraudByType.length > 0 && (
        <Card className="border-slate-700 bg-slate-800/50">
          <CardHeader>
            <CardTitle>Fraud Distribution by Transaction Type</CardTitle>
            <CardDescription>Breakdown of fraud cases by transaction type</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={fraudByType}>
                <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                <XAxis dataKey="type" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }} />
                <Legend />
                <Bar dataKey="fraud" fill="#ef4444" name="Fraud" />
                <Bar dataKey="safe" fill="#22c55e" name="Safe" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}

      {/* Fraud by Device OS */}
      {fraudByOS.length > 0 && (
        <Card className="border-slate-700 bg-slate-800/50">
          <CardHeader>
            <CardTitle>Fraud Distribution by Device OS</CardTitle>
            <CardDescription>Breakdown of fraud cases by operating system</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={fraudByOS}>
                <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                <XAxis dataKey="os" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }} />
                <Legend />
                <Bar dataKey="fraud" fill="#ef4444" name="Fraud" />
                <Bar dataKey="safe" fill="#22c55e" name="Safe" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}

      {/* Fraud by Payment Gateway */}
      {fraudByGateway.length > 0 && (
        <Card className="border-slate-700 bg-slate-800/50">
          <CardHeader>
            <CardTitle>Fraud Distribution by Payment Gateway</CardTitle>
            <CardDescription>Breakdown of fraud cases by payment provider</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={fraudByGateway}>
                <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                <XAxis dataKey="gateway" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }} />
                <Legend />
                <Bar dataKey="fraud" fill="#ef4444" name="Fraud" />
                <Bar dataKey="safe" fill="#22c55e" name="Safe" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}

      {/* Fraud Probability Distribution */}
      {probabilityDistribution.length > 0 && (
        <Card className="border-slate-700 bg-slate-800/50">
          <CardHeader>
            <CardTitle>Fraud Probability Distribution</CardTitle>
            <CardDescription>Distribution of fraud probability scores</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={probabilityDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                <XAxis dataKey="range" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }} />
                <Bar dataKey="count" fill="#3b82f6" name="Count" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}

      {/* Transaction Amount Distribution */}
      {amountDistribution.length > 0 && (
        <Card className="border-slate-700 bg-slate-800/50">
          <CardHeader>
            <CardTitle>Fraud by Transaction Amount</CardTitle>
            <CardDescription>Breakdown of fraud cases by transaction amount range</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={amountDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                <XAxis dataKey="range" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }} />
                <Legend />
                <Bar dataKey="fraud" fill="#ef4444" name="Fraud" />
                <Bar dataKey="safe" fill="#22c55e" name="Safe" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
