import React from "react";
import { useAppContext } from "../../context/AppContext";

const InsightsPanel = () => {
  const { transactions } = useAppContext();

  if (transactions.length === 0) {
    return (
      <div className="bg-white p-4 rounded-xl shadow">
        <p className="text-gray-500">No insights available</p>
      </div>
    );
  }

  // 🥇 Highest Spending Category
  const categoryMap = {};

  transactions.forEach((t) => {
    if (t.type === "expense") {
      categoryMap[t.category] =
        (categoryMap[t.category] || 0) + t.amount;
    }
  });

  let topCategory = "N/A";
  let maxAmount = 0;

  for (let category in categoryMap) {
    if (categoryMap[category] > maxAmount) {
      maxAmount = categoryMap[category];
      topCategory = category;
    }
  }

  // 📊 Monthly Comparison
  const currentMonth = new Date().getMonth();
  const prevMonth = currentMonth - 1;

  let currentMonthExpense = 0;
  let prevMonthExpense = 0;

  transactions.forEach((t) => {
    const month = new Date(t.date).getMonth();

    if (t.type === "expense") {
      if (month === currentMonth) {
        currentMonthExpense += t.amount;
      } else if (month === prevMonth) {
        prevMonthExpense += t.amount;
      }
    }
  });

  // 💡 Insight Message
  let insightMessage = "No major change";

  if (prevMonthExpense > 0) {
    const change =
      ((currentMonthExpense - prevMonthExpense) /
        prevMonthExpense) *
      100;

    if (change > 0) {
      insightMessage = `You spent ${change.toFixed(
        1
      )}% more than last month`;
    } else {
      insightMessage = `You reduced spending by ${Math.abs(
        change
      ).toFixed(1)}%`;
    }
  }

  return (
    // <div className="bg-white p-4 rounded-xl shadow space-y-3">
    <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-md text-gray-800 dark:text-white">
      <h2 className="text-lg font-semibold">
        Insights
      </h2>

      <p>
        🥇 Top Spending Category:{" "}
        <span className="font-semibold text-red-600">
          {topCategory}
        </span>
      </p>

      <p>
        📊 This Month Expense: ₹{currentMonthExpense}
      </p>

      <p>
        📉 Last Month Expense: ₹{prevMonthExpense}
      </p>

      <p className="text-blue-600 font-medium">
        💡 {insightMessage}
      </p>
    </div>
  );
};

export default InsightsPanel;