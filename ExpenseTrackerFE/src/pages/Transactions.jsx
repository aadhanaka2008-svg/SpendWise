
import React, { useState } from "react";

import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import RecentTransactions from "../components/RecentTransactions";
import ExpenseForm from "../components/ExpenseForm";

import "./Dashboard.css";

function Transactions() {
  const [showForm, setShowForm] = useState(false);
  const [refresh, setRefresh] = useState(0);
  const [selectedExpense, setSelectedExpense] = useState(null);

  const refreshTransactions = () => {
    setRefresh((prev) => prev + 1);
  };

  const handleAddExpense = () => {
    setSelectedExpense(null);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleEditExpense = (expense) => {
    setSelectedExpense(expense);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const closeForm = () => {
    setShowForm(false);
    setSelectedExpense(null);
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main">
        <Header />

        <h1>Transactions</h1>

        <p className="welcome-text">
          Manage all your expenses in one place.
        </p>

        <button
          className="add-expense-btn"
          type="button"
          onClick={handleAddExpense}
        >
          + Add Expense
        </button>

        {showForm && (
          <ExpenseForm
            showList={false}
            expense={selectedExpense}
            onClose={closeForm}
            onSuccess={refreshTransactions}
          />
        )}

        <RecentTransactions
          key={refresh}
          onEdit={handleEditExpense}
          onSuccess={refreshTransactions}
        />
      </main>
    </div>
  );
}

export default Transactions;
