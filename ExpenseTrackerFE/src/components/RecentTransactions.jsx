
import React, { useEffect, useState } from "react";
import {
  getExpenses,
  deleteExpense
} from "../api/expenseApi";
import "./RecentTransactions.css";

function RecentTransactions({ onEdit, onSuccess }) {
  const [expenses, setExpenses] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const loadExpenses = async () => {
    try {
      const res = await getExpenses();
      setExpenses(res.data);
    } catch (error) {
      console.log("Error loading transactions:", error);
    }
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  const categories = [
    "All",
    ...new Set(
      expenses
        .map((expense) => expense.category?.trim())
        .filter(Boolean)
    )
  ];

  const filteredExpenses = expenses
    .filter((expense) => {
      const searchText = search.toLowerCase().trim();

      const matchesSearch =
        expense.title?.toLowerCase().includes(searchText) ||
        expense.category?.toLowerCase().includes(searchText) ||
        expense.description?.toLowerCase().includes(searchText);

      const matchesCategory =
        selectedCategory === "All" ||
        expense.category?.toLowerCase() ===
          selectedCategory.toLowerCase();

      return matchesSearch && matchesCategory;
    })
    .slice()
    .reverse();

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this expense?")) {
      try {
        await deleteExpense(id);
        await loadExpenses();

        if (onSuccess) {
          onSuccess();
        }
      } catch (error) {
        console.log("Error deleting expense:", error);
        alert("Unable to delete expense. Please try again.");
      }
    }
  };

  return (
    <div className="transactions-section">

      <div className="transactions-heading">
        <div>
          <h2>Recent Transactions</h2>
          <p>Your latest expense records</p>
        </div>

        <span>{filteredExpenses.length} Records</span>
      </div>

      <div className="transaction-filters">
        <div className="search-box">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search expenses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="category-filter">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category === "All" ? "All Categories" : category}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          className="clear-filter-btn"
          onClick={() => {
            setSearch("");
            setSelectedCategory("All");
          }}
        >
          Clear
        </button>
      </div>

      <div className="table-container">
        <table className="expense-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Description</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredExpenses.length === 0 ? (
              <tr>
                <td colSpan="6" className="no-expenses">
                  No matching expenses found.
                </td>
              </tr>
            ) : (
              filteredExpenses.map((expense) => (
                <tr key={expense._id}>
                  <td>{expense.title}</td>
                  <td>{expense.category}</td>
                  <td>
                    {expense.description?.trim() || "—"}
                  </td>
                  <td>{expense.date?.slice(0, 10)}</td>
                  <td>
                    ₹{Number(expense.amount).toLocaleString("en-IN")}
                  </td>
                  <td>
                    <button
                      className="edit-btn"
                      type="button"
                      onClick={() => onEdit(expense)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      type="button"
                      onClick={() => handleDelete(expense._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default RecentTransactions;
