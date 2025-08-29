import React, { useState, useEffect } from "react";
import {
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  BanknotesIcon,
  ChartBarIcon,
  CircleStackIcon,
  CreditCardIcon,
  DocumentTextIcon,
  EyeIcon,
  FunnelIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";

const DashboardPage = () => {
  const [isMounted, setIsMounted] = useState(false);
  const [timeRange, setTimeRange] = useState("month");
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Sample data - in a real app this would come from API
  const financialData = {
    balance: 5760.95,
    income: 125000,
    expenses: 118239.05,
    netFlow: 6760.95,
    transactions: 45,
    fulizaDebt: 484.86,
    spendingByCategory: [
      {
        name: "Airtime & Data",
        amount: 450,
        percentage: 32,
        color: "bg-indigo-500",
      },
      {
        name: "Transfers",
        amount: 385,
        percentage: 27,
        color: "bg-purple-500",
      },
      { name: "Shopping", amount: 280, percentage: 20, color: "bg-pink-500" },
      { name: "Transport", amount: 200, percentage: 14, color: "bg-blue-500" },
      { name: "Other", amount: 85, percentage: 6, color: "bg-gray-500" },
    ],
    recentTransactions: [
      {
        id: 1,
        name: "SAFARICOM DATA BUNDLES",
        date: "2025-07-29",
        amount: -20,
        type: "Sent Money",
        category: "Airtime & Data",
      },
      {
        id: 2,
        name: "RUBIS LANET",
        date: "2025-07-26",
        amount: -200,
        type: "Paid To Business",
        category: "Transport",
      },
      {
        id: 3,
        name: "Co-operative Bank",
        date: "2025-07-27",
        amount: -5000,
        type: "Sent Money",
        category: "Transfers",
      },
      {
        id: 4,
        name: "SAMWEL NDUNGU",
        date: "2025-07-27",
        amount: -165,
        type: "Sent Money",
        category: "Transfers",
      },
      {
        id: 5,
        name: "Salary Deposit",
        date: "2025-07-25",
        amount: 150000,
        type: "Received Money",
        category: "Income",
      },
    ],
    spendingTrend: [
      { month: "Jan", amount: 120000 },
      { month: "Feb", amount: 115000 },
      { month: "Mar", amount: 125000 },
      { month: "Apr", amount: 118000 },
      { month: "May", amount: 122000 },
      { month: "Jun", amount: 119000 },
      { month: "Jul", amount: 118239 },
    ],
  };

  const metrics = [
    {
      title: "Current Balance",
      value: `Ksh ${financialData.balance.toLocaleString()}`,
      change: "+12.5%",
      isPositive: true,
      icon: BanknotesIcon,
      color: "text-green-500",
    },
    {
      title: "Total Income",
      value: `Ksh ${financialData.income.toLocaleString()}`,
      change: "+8.2%",
      isPositive: true,
      icon: ArrowTrendingUpIcon,
      color: "text-blue-500",
    },
    {
      title: "Total Expenses",
      value: `Ksh ${financialData.expenses.toLocaleString()}`,
      change: "+5.7%",
      isPositive: false,
      icon: ArrowTrendingDownIcon,
      color: "text-red-500",
    },
    {
      title: "Fuliza Debt",
      value: `Ksh ${financialData.fulizaDebt.toLocaleString()}`,
      change: "Due 27/08/25",
      isPositive: false,
      icon: CreditCardIcon,
      color: "text-yellow-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      {/* Background Effects */}
      <div className="fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-indigo-900 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-900 rounded-full opacity-20 blur-3xl"></div>
      </div>



      {/* Main Content */}
      <main className="relative z-10 container mx-auto px-4 py-6">
        {/* Dashboard Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold">Dashboard</h2>
          <p className="text-gray-400">
            Welcome back! Here's your financial overview
          </p>
        </div>

        {/* Time Range Filter */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex space-x-1 bg-gray-800 p-1 rounded-lg">
            {["day", "week", "month", "year"].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-3 py-1 text-sm rounded-md transition-colors ${
                  timeRange === range
                    ? "bg-indigo-600 text-white"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                {range.charAt(0).toUpperCase() + range.slice(1)}
              </button>
            ))}
          </div>

          <button className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-md transition-colors">
            <DocumentTextIcon className="h-5 w-5" />
            <span>Generate Report</span>
          </button>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <div
                key={index}
                className={`bg-gray-800 rounded-xl p-5 border border-gray-700 transform transition-all duration-300 hover:scale-105 ${
                  isMounted
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-gray-400 text-sm">{metric.title}</p>
                    <p className="text-2xl font-bold mt-1">{metric.value}</p>
                  </div>
                  <div
                    className={`p-2 rounded-lg ${metric.color} bg-opacity-10`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                </div>
                <div
                  className={`flex items-center mt-4 text-sm ${
                    metric.isPositive ? "text-green-400" : "text-red-400"
                  }`}
                >
                  {metric.isPositive ? (
                    <ArrowTrendingUpIcon className="h-4 w-4 mr-1" />
                  ) : (
                    <ArrowTrendingDownIcon className="h-4 w-4 mr-1" />
                  )}
                  <span>{metric.change}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Charts and Transactions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Spending Chart */}
          <div className="lg:col-span-2 bg-gray-800 rounded-xl p-6 border border-gray-700">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold">Spending Trend</h3>
              <button className="text-sm text-indigo-400 hover:text-indigo-300 flex items-center">
                <EyeIcon className="h-4 w-4 mr-1" />
                View Details
              </button>
            </div>

            <div className="h-64">
              {/* Simple bar chart visualization */}
              <div className="flex items-end h-48 space-x-2 mt-4">
                {financialData.spendingTrend.map((item, index) => {
                  const height = (item.amount / 140000) * 100;
                  return (
                    <div
                      key={index}
                      className="flex flex-col items-center flex-1"
                    >
                      <div
                        className="w-full bg-indigo-500 rounded-t-lg transition-all duration-500"
                        style={{ height: `${height}%` }}
                      ></div>
                      <span className="text-xs text-gray-400 mt-2">
                        {item.month}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-700">
                <div>
                  <p className="text-gray-400">Average Monthly Spending</p>
                  <p className="text-xl font-semibold">Ksh 119,605</p>
                </div>
                <div className="text-right">
                  <p className="text-green-400 flex items-center justify-end">
                    <ArrowTrendingUpIcon className="h-4 w-4 mr-1" />
                    <span>2.4% from last month</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Spending by Category */}
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold">Spending by Category</h3>
              <button className="text-sm text-indigo-400 hover:text-indigo-300 flex items-center">
                <FunnelIcon className="h-4 w-4 mr-1" />
                Filter
              </button>
            </div>

            <div className="space-y-4">
              {financialData.spendingByCategory.map((category, index) => (
                <div key={index}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm">{category.name}</span>
                    <span className="text-sm font-medium">
                      Ksh {category.amount}
                    </span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                      className={`${category.color} h-2 rounded-full transition-all duration-500`}
                      style={{ width: `${category.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="mt-6 bg-gray-800 rounded-xl p-6 border border-gray-700">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold">Recent Transactions</h3>
            <button className="text-sm text-indigo-400 hover:text-indigo-300">
              View All
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-gray-400 border-b border-gray-700">
                  <th className="pb-3">Description</th>
                  <th className="pb-3">Category</th>
                  <th className="pb-3">Date</th>
                  <th className="pb-3 text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                {financialData.recentTransactions.map((transaction) => (
                  <tr
                    key={transaction.id}
                    className="border-b border-gray-700 last:border-0 hover:bg-gray-750"
                  >
                    <td className="py-3">
                      <div className="flex items-center">
                        <div className="p-2 rounded-lg bg-gray-700 mr-3">
                          <DocumentTextIcon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-medium">{transaction.name}</p>
                          <p className="text-sm text-gray-400">
                            {transaction.type}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3">
                      <span className="px-2 py-1 text-xs bg-gray-700 rounded-full">
                        {transaction.category}
                      </span>
                    </td>
                    <td className="py-3">{transaction.date}</td>
                    <td
                      className={`py-3 text-right font-medium ${
                        transaction.amount > 0
                          ? "text-green-400"
                          : "text-red-400"
                      }`}
                    >
                      {transaction.amount > 0 ? "+" : ""}
                      {transaction.amount.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Fuliza Warning */}
        {financialData.fulizaDebt > 0 && (
          <div className="mt-6 bg-yellow-900 bg-opacity-20 border border-yellow-800 rounded-xl p-4">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <svg
                  className="h-5 w-5 text-yellow-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-yellow-300">
                  Fuliza Debt Outstanding
                </h3>
                <div className="mt-2 text-sm text-yellow-200">
                  <p>
                    You have an outstanding Fuliza debt of Ksh{" "}
                    {financialData.fulizaDebt} due on 27/08/25.
                  </p>
                </div>
                <div className="mt-4">
                  <button className="bg-yellow-800 hover:bg-yellow-700 text-white px-4 py-2 rounded-md text-sm font-medium">
                    Repay Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default DashboardPage;
