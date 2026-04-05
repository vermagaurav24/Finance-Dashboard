import React, { useState } from "react";
import { useAppContext } from "../../context/AppContext";

const AddTransactionModal = ({ onClose, editData }) => {
  const { addTransaction, transactions, setTransactions } = useAppContext();

  const [formData, setFormData] = useState(
    editData || {
      date: "",
      amount: "",
      category: "",
      type: "expense",
    }
  );

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editData) {
      // UPDATE
      const updated = transactions.map((t) =>
        t.id === editData.id ? { ...formData, id: editData.id } : t
      );
      setTransactions(updated);
    } else {
      // ADD
      addTransaction({
        id: Date.now(),
        ...formData,
        amount: Number(formData.amount),
      });
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl w-full max-w-md">
        <h2 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">
          Add Transaction
        </h2>

        <form onSubmit={handleSubmit} className="space-y-3">

          <input
            type="date"
            name="date"
            required
            onChange={handleChange}
            className="w-full border p-2 rounded bg-white dark:bg-gray-700 text-black dark:text-white"
          />

          <input
            type="number"
            name="amount"
            placeholder="Amount"
            required
            onChange={handleChange}
            className="w-full border p-2 rounded bg-white dark:bg-gray-700 text-black dark:text-white"
          />

          <input
            type="text"
            name="category"
            placeholder="Category"
            required
            onChange={handleChange}
            className="w-full border p-2 rounded bg-white dark:bg-gray-700 text-black dark:text-white"
          />

          <select
            name="type"
            onChange={handleChange}
            className="w-full border p-2 rounded bg-white dark:bg-gray-700 text-black dark:text-white"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1 border rounded"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-1 rounded"
            >
              Add
            </button>
          </div>

        </form>
      </div>

    </div>
  );
};

export default AddTransactionModal;