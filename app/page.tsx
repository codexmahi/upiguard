"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { AlertCircle, TrendingUp, Activity } from "lucide-react";
import TransactionAnalyzer from "@/components/transaction-analyzer";
import FraudStats from "@/components/fraud-stats";
import TransactionTable from "@/components/transaction-table";
import AnalyticsCharts from "@/components/analytics-charts";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"analyze" | "dashboard">(
    "analyze"
  );
  const [transactions, setTransactions] = useState<any[]>([]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">UPIGuard</h1>
                <p className="text-sm text-slate-400">
                  Real-time transaction analysis
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant={activeTab === "analyze" ? "default" : "outline"}
                onClick={() => setActiveTab("analyze")}
                className="gap-2"
              >
                <Activity className="w-4 h-4" />
                Analyze
              </Button>
              <Button
                variant={activeTab === "dashboard" ? "default" : "outline"}
                onClick={() => setActiveTab("dashboard")}
                className="gap-2"
              >
                <TrendingUp className="w-4 h-4" />
                Dashboard
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === "analyze" ? (
          <div className="grid gap-6">
            <TransactionAnalyzer
              onTransactionAnalyzed={(tx) =>
                setTransactions([tx, ...transactions])
              }
            />
          </div>
        ) : (
          <div className="grid gap-6">
            <FraudStats transactions={transactions} />
            <AnalyticsCharts transactions={transactions} />
            <TransactionTable transactions={transactions} />
          </div>
        )}
      </div>
    </main>
  );
}
