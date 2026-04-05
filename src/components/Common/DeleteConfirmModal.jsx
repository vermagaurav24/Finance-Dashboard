import React from "react";

const DeleteConfirmModal = ({ onConfirm, onCancel }) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl w-full max-w-sm shadow-lg">
        
        <h2 className="text-lg font-semibold mb-3 text-gray-800 dark:text-white">
          Confirm Delete
        </h2>

        <p className="text-gray-600 dark:text-gray-300 mb-5">
          Are you sure you want to delete this transaction? This action cannot be undone.
        </p>

        <div className="flex justify-end gap-3">
          
          <button
            onClick={onCancel}
            className="px-4 py-1 border rounded dark:bg-gray-700 dark:text-white"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
          >
            Delete
          </button>

        </div>

      </div>
    </div>
  );
};

export default DeleteConfirmModal;