import React from "react";
import { useAppContext } from "../../context/AppContext";

const TransactionFilter = () => {
  const {
    search,
    setSearch,
    filterType,
    setFilterType,
    sortBy,
    setSortBy,
  } = useAppContext();

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-md flex flex-col md:flex-row gap-4 md:items-center justify-between">
      
      <input
        type="text"
        placeholder="Search category..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 rounded w-full md:w-1/3 bg-white dark:bg-gray-700 text-black dark:text-white"
      />

      <select
        value={filterType}
        onChange={(e) => setFilterType(e.target.value)}
        className="border p-2 rounded bg-white dark:bg-gray-700 text-black dark:text-white"
      >
        <option value="all">All</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
        className="border p-2 rounded bg-white dark:bg-gray-700 text-black dark:text-white"
      >
        <option value="date">Sort by Date</option>
        <option value="amount">Sort by Amount</option>
      </select>

    </div>
  );
};

export default TransactionFilter;