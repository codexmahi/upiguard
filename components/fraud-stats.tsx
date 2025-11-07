"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertTriangle, CheckCircle2, TrendingUp, Activity, DollarSign, Zap } from "lucide-react"

export default function FraudStats({ transactions }: { transactions: any[] }) {
  const fraudCount = transactions.filter((t) => t.is_fraud).length
  const safeCount = transactions.filter((t) => !t.is_fraud).length
  const fraudRate = transactions.length > 0 ? ((fraudCount / transactions.length) * 100).toFixed(2) : 0
  const totalAmount = transactions.reduce((sum, t) => sum + (t.amount || 0), 0)
  const fraudAmount = transactions.filter((t) => t.is_fraud).reduce((sum, t) => sum + (t.amount || 0), 0)
  const avgFraudProbability =
    transactions.length > 0
      ? ((transactions.reduce((sum, t) => sum + (t.fraud_probability || 0), 0) / transactions.length) * 100).toFixed(2)
      : 0

  const stats = [
    {
      title: "Total Transactions",
      value: transactions.length,
      icon: Activity,
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-500/10",
    },
    {
      title: "Fraud Detected",
      value: fraudCount,
      icon: AlertTriangle,
      color: "from-red-500 to-orange-500",
      bgColor: "bg-red-500/10",
    },
    {
      title: "Safe Transactions",
      value: safeCount,
      icon: CheckCircle2,
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-green-500/10",
    },
    {
      title: "Fraud Rate",
      value: `${fraudRate}%`,
      icon: TrendingUp,
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-500/10",
    },
    {
      title: "Total Amount",
      value: `₹${(totalAmount / 1000).toFixed(1)}K`,
      icon: DollarSign,
      color: "from-yellow-500 to-orange-500",
      bgColor: "bg-yellow-500/10",
    },
    {
      title: "Avg Risk Score",
      value: `${avgFraudProbability}%`,
      icon: Zap,
      color: "from-indigo-500 to-blue-500",
      bgColor: "bg-indigo-500/10",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon
        return (
          <Card
            key={index}
            className="border-slate-700 bg-slate-800/50 backdrop-blur-sm hover:bg-slate-800/70 transition-all"
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-slate-300">{stat.title}</CardTitle>
                <div
                  className={`w-10 h-10 rounded-lg ${stat.bgColor} bg-gradient-to-br ${stat.color} flex items-center justify-center`}
                >
                  <Icon className="w-5 h-5 text-white" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{stat.value}</div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
