import { createContext, useContext, useState, useEffect } from "react";
import transactionsData from "../data/transactions";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Role State
  const [role, setRole] = useState("viewer");

  // Sorting
  const [sortBy, setSortBy] = useState("date");

  // Dark Mode (FIXED)
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });

  // Transactions State
  const [transactions, setTransactions] = useState(() => {
    try {
      const storedData = localStorage.getItem("transactions");

      if (!storedData) return transactionsData;

      const parsedData = JSON.parse(storedData);

      if (!parsedData || parsedData.length === 0) {
        return transactionsData;
      }

      return parsedData;
    } catch (error) {
      console.error("Error parsing localStorage:", error);
      return transactionsData;
    }
  });

  // Filters
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");

  // Save transactions
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  // Save dark mode (IMPORTANT)
  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  // Add Transaction
  const addTransaction = (newTransaction) => {
    setTransactions((prev) => [...prev, newTransaction]);
  };

  // Delete Transaction
  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
        role,
        setRole,
        transactions,
        addTransaction,
        deleteTransaction,
        search,
        setSearch,
        filterType,
        setFilterType,
        sortBy,
        setSortBy,
        darkMode,
        setDarkMode,
        setTransactions,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);