# 💰 Finance Dashboard

A modern, responsive **Finance Dashboard Web App** built using React, designed to help users track transactions, visualize financial data, and gain meaningful insights.

---

# 🚀 📌 Project Overview

This project simulates a **real-world finance tracking application** where users can:

➡️ View financial summaries
➡️ Analyze spending patterns
➡️ Manage transactions (CRUD)
➡️ Switch roles (Admin / Viewer)
➡️ Toggle dark/light mode 🌙☀️

---

# 🧠 ⚙️ How the Project Works (Step-by-Step)

---

## 🏁 Step 1: App Initialization

* React app is created using **Vite**
* Tailwind CSS is used for styling
* Global state is managed using **Context API**

➡️ All data flows from a central store (`AppContext`)

---

## 🗂️ Step 2: State Management (Core Logic)

We manage:

* 📊 `transactions` → All financial data
* 🔍 `search`, `filterType`, `sortBy` → Filtering logic
* 👤 `role` → Admin / Viewer
* 🌙 `darkMode` → Theme control

➡️ State is stored in **Context API**
➡️ Data is persisted using **localStorage**

---

## 📊 Step 3: Dashboard Overview

### 🔹 Summary Cards

* Total Balance = Income - Expenses
* Total Income
* Total Expenses

➡️ Calculated dynamically from transactions

---

### 🔹 Charts (Dynamic)

#### 📈 Balance Trend (Line Chart)

➡️ Shows how balance changes over time
➡️ Updates automatically when data changes

#### 🥧 Spending Breakdown (Pie Chart)

➡️ Groups expenses by category
➡️ Visualizes spending distribution

---

## 📋 Step 4: Transactions Section

Displays all transactions in a table:

* 📅 Date
* 💰 Amount
* 🏷️ Category
* 🔄 Type (Income / Expense)

---

### 🔍 Features Implemented

✔ Search by category
✔ Filter (Income / Expense)
✔ Sort (Date / Amount)

➡️ All operations are applied on derived state (no mutation)

---

## 🔐 Step 5: Role-Based UI

Two roles:

### 👤 Viewer

* Can only view data

### 🛠️ Admin

* ➕ Add transactions
* ✏️ Edit transactions
* ❌ Delete transactions

➡️ Controlled using conditional rendering

---

## ➕ Step 6: Add / Edit Transactions (CRUD)

### ➕ Add

* Opens modal form
* Saves new transaction

### ✏️ Edit

* Opens same modal
* Pre-fills data
* Updates transaction

### ❌ Delete

* Shows custom confirmation modal
* Prevents accidental deletion

---

## 💡 Step 7: Insights Section

Automatically generated insights:

* 🥇 Highest spending category
* 📊 Monthly comparison
* 💬 Smart message (increase/decrease spending)

➡️ Derived from transaction data

---

## 🌙 Step 8: Dark Mode

* Toggle between Light / Dark theme
* Stored in localStorage
* Applied using Tailwind `dark:` classes

➡️ Controlled globally via Context

---

## 🧭 Step 9: Navbar (UX Improvement)

* Sticky navigation bar
* Contains:

  * App title (scroll-to-top feature 🔝)
  * Dark mode toggle
  * Role switcher

➡️ Improves accessibility and usability

---

## 📤 Step 10: Export Feature

* Export all transactions as JSON
* Useful for backup or analysis

---

# 🎨 UI & UX Highlights

✔ Clean and modern design
✔ Fully responsive (mobile + desktop)
✔ Smooth transitions
✔ Dark mode support
✔ Proper spacing and alignment
✔ Empty state handling

---

# 🧱 Folder Structure

```
src/
│
├── components/
│   ├── Dashboard/
│   ├── Transactions/
│   ├── Insights/
│   ├── Common/
│
├── context/
│   └── AppContext.jsx
│
├── pages/
│   └── DashboardPage.jsx
│
├── data/
│   └── transactions.js
│
├── App.jsx
├── main.jsx
```

---

# 🛠️ Tech Stack

* ⚛️ React (Vite)
* 🎨 Tailwind CSS
* 📊 Recharts (Charts)
* 🧠 Context API (State Management)
* 💾 LocalStorage (Persistence)

---

# ▶️ Setup Instructions

```bash
npm install
npm run dev
```

---

# 🧪 Features Summary

✔ Dashboard summary
✔ Dynamic charts
✔ Transactions CRUD
✔ Filtering & sorting
✔ Role-based UI
✔ Insights generation
✔ Dark mode
✔ Export functionality
✔ Custom modals

---

# 🏆 Key Highlights

🔥 Real-time data updates
🔥 Clean architecture
🔥 Product-level UX thinking
🔥 Full CRUD implementation
🔥 Reusable components

---

# 🚀 Future Improvements

* 📱 Mobile-first optimization
* 🔐 Backend integration
* 📊 Advanced analytics
* 📁 CSV export
* 🎞️ Animations

---

# 👨‍💻 Author

**Gaurav Verma**

---

# ⭐ Final Note

This project demonstrates:

➡️ Strong frontend fundamentals
➡️ Real-world application thinking
➡️ Scalable architecture
➡️ Clean UI/UX design

---

💯 *Ready for internships, portfolios, and real-world applications*
