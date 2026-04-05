import React from "react";
import { useAppContext } from "../../context/AppContext";

const SummaryCards = () => {
  const { transactions } = useAppContext();

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const balance = income - expenses;

  const cardStyle =
    "p-5 rounded-2xl shadow-md hover:shadow-lg transition bg-white dark:bg-gray-800";

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      
      <div className={cardStyle}>
        <h3 className="text-gray-500 dark:text-gray-400">
          Total Balance
        </h3>
        <p className="text-2xl font-bold text-blue-600">
          ₹{balance.toLocaleString()}
        </p>
      </div>

      <div className={cardStyle}>
        <h3 className="text-gray-500 dark:text-gray-400">
          Income
        </h3>
        <p className="text-2xl font-bold text-green-600">
          ₹{income.toLocaleString()}
        </p>
      </div>

      <div className={cardStyle}>
        <h3 className="text-gray-500 dark:text-gray-400">
          Expenses
        </h3>
        <p className="text-2xl font-bold text-red-600">
          ₹{expenses.toLocaleString()}
        </p>
      </div>

    </div>
  );
};

export default SummaryCards;