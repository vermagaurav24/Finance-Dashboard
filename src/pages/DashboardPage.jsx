import React, { useState } from "react";
import AddTransactionModal from "../components/Transactions/AddTransactionModal";
import SummaryCards from "../components/Dashboard/SummaryCards";
import BalanceChart from "../components/Dashboard/BalanceChart";
import CategoryChart from "../components/Dashboard/CategoryChart";
import TransactionList from "../components/Transactions/TransactionList";
import TransactionFilter from "../components/Transactions/TransactionFilter";
import { useAppContext } from "../context/AppContext";
import InsightsPanel from "../components/Insights/InsightsPanel";

const DashboardPage = () => {
  const { role, transactions } = useAppContext();

  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState(null);

  // 📤 Export Function
  const exportData = () => {
    const dataStr = JSON.stringify(transactions, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "transactions.json";
    a.click();
  };

  return (
    <div className="p-4 md:p-6 space-y-6">

      {/* Buttons */}
      <div className="flex gap-3 flex-wrap">
        {role === "admin" && (
          <button
            onClick={() => setShowModal(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded 
            hover:bg-blue-700 
            dark:bg-white dark:text-black dark:hover:bg-gray-200"
          >
            + Add Transaction
          </button>
        )}

        <button
          onClick={exportData}
          className="border px-4 py-2 rounded dark:bg-white dark:text-black"
        >
          Export
        </button>
      </div>

      {/* Summary */}
      <SummaryCards />

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <BalanceChart />
        <CategoryChart />
      </div>

      {/* Filters */}
      <TransactionFilter />

      {/* ✅ ONLY ONE TransactionList */}
      <TransactionList
        onEdit={(data) => {
          setEditData(data);
          setShowModal(true);
        }}
      />

      {/* Insights */}
      <InsightsPanel />

      {/* Modal */}
      {showModal && (
        <AddTransactionModal
          onClose={() => {
            setShowModal(false);
            setEditData(null);
          }}
          editData={editData}
        />
      )}

    </div>
  );
};

export default DashboardPage;