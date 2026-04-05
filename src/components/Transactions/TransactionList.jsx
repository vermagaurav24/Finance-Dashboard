import React from "react";
import { useAppContext } from "../../context/AppContext";
import { useState } from "react";
import DeleteConfirmModal from "../Common/DeleteConfirmModal";

const TransactionList = ({ onEdit }) => {

  const { setEditData, setShowModal } = useAppContext();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const {
    transactions,
    search,
    filterType,
    sortBy,
    role,
    deleteTransaction,
  } = useAppContext();

  const handleEdit = (transaction) => {
    console.log("Edit clicked:", transaction);

    // Later we connect modal here
  };

  let filtered = transactions.filter((t) => {
    return (
      t.category.toLowerCase().includes(search.toLowerCase()) &&
      (filterType === "all" || t.type === filterType)
    );
  });

  filtered.sort((a, b) =>
    sortBy === "amount"
      ? b.amount - a.amount
      : new Date(b.date) - new Date(a.date)
  );

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-md">
      <h2 className="text-lg font-semibold mb-3 text-gray-800 dark:text-white">
        Transactions
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
        <thead>
          <tr className="border-b text-gray-600 dark:text-gray-300">
            <th className="py-2">Date</th>
            <th>Category</th>
            <th>Type</th>
            <th className="text-right pr-6">Amount</th>
            {role === "admin" && (
              <th className="text-center pl-6">Action</th>
            )}
          </tr>
        </thead>

         <tbody>
  {filtered.map((t) => (
    <tr
      key={t.id}
      className="border-b hover:bg-gray-50 dark:hover:bg-gray-700"
    >
      {/* Date */}
      <td className="text-gray-800 dark:text-gray-200">
        {new Date(t.date).toLocaleDateString()}
      </td>

      {/* Category */}
      <td className="text-gray-800 dark:text-gray-200">
        {t.category}
      </td>

      {/* Type */}
      <td
        className={
          t.type === "income"
            ? "text-green-500"
            : "text-red-500"
        }
      >
        {t.type}
      </td>

      {/* Amount */}
      <td className="text-right pr-6 font-semibold text-gray-900 dark:text-white">
        ₹{t.amount.toLocaleString()}
      </td>

      {/* Action */}
      {role === "admin" && (
        <td className="text-center pl-6 space-x-2">
          
          <button
            onClick={() => onEdit(t)}
            className="text-blue-500 hover:text-blue-700"
          >
            Edit
          </button>

          <button
            onClick={() => {
              setSelectedId(t.id);
              setShowDeleteModal(true);
            }}
            className="text-red-500 hover:text-red-700"
          >
            Delete
          </button>

          {showDeleteModal && (
            <DeleteConfirmModal
              onConfirm={() => {
                deleteTransaction(selectedId);
                setShowDeleteModal(false);
              }}
              onCancel={() => setShowDeleteModal(false)}
            />
          )}

        </td>
      )}
    </tr>
  ))}
</tbody>

        </table>
      </div>
    </div>
  );
};

export default TransactionList;