import React, { useState, useEffect } from "react";

import {
  addExpense,
  getExpenses,
  updateExpense,
  deleteExpense
} from "../api/expenseApi";

import "./ExpenseForm.css";

function ExpenseForm({
  showList = true,
  onClose,
  onSuccess,
  expense
}) {
  const emptyForm = {
    title: "",
    amount: "",
    category: "",
    date: "",
    description: ""
  };

  const [form, setForm] = useState(emptyForm);
  const [expenses, setExpenses] = useState([]);
  const [editId, setEditId] = useState(null);

  const loadExpenses = async () => {
    try {
      const res = await getExpenses();
      setExpenses(res.data);
    } catch (error) {
      console.log("Error loading expenses:", error);
    }
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  // Load selected expense details when editing
  useEffect(() => {
    if (expense) {
      setForm({
        title: expense.title || "",
        amount: expense.amount || "",
        category: expense.category || "",
        date: expense.date ? expense.date.slice(0, 10) : "",
        description: expense.description || ""
      });

      setEditId(expense._id);
    } else {
      setForm(emptyForm);
      setEditId(null);
    }
  }, [expense]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId === null) {
        await addExpense(form);
      } else {
        await updateExpense(editId, form);
      }

      await loadExpenses();

      if (onSuccess) {
        onSuccess();
      }

      if (onClose) {
        onClose();
      }

    } catch (error) {
      console.log("Error saving expense:", error);
      alert("Unable to save expense. Please try again.");
    }
  };

  const handleEdit = (expense) => {
    setForm({
      title: expense.title || "",
      amount: expense.amount || "",
      category: expense.category || "",
      date: expense.date ? expense.date.slice(0, 10) : "",
      description: expense.description || ""
    });

    setEditId(expense._id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      try {
        await deleteExpense(id);
        await loadExpenses();

        if (onSuccess) {
          onSuccess();
        }
      } catch (error) {
        console.log("Error deleting expense:", error);
      }
    }
  };

  return (
    <div className="expense-form-container">

      <h2>{editId !== null ? "Update Expense" : "Add New Expense"}</h2>

      <form onSubmit={handleSubmit} className="expense-form">

        <div className="form-grid">

          <div className="form-group">
            <label>📝 Expense Title</label>
            <input
              type="text"
              name="title"
              placeholder="Enter expense title"
              value={form.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>💰 Amount (₹)</label>
            <input
              type="number"
              name="amount"
              placeholder="Enter amount"
              value={form.amount}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>📂 Category</label>
            <input
              type="text"
              name="category"
              placeholder="Food, Travel, Shopping..."
              value={form.category}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>📅 Date</label>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
            />
          </div>

          <div className="form-group full-width">
            <label>📌 Description</label>
            <textarea
              name="description"
              placeholder="Add a short description..."
              value={form.description}
              onChange={handleChange}
            />
          </div>

        </div>

        <div className="form-actions">
          <button type="submit">
            {editId === null ? "＋ Add Expense" : "Update Expense"}
          </button>

          {onClose && (
            <button type="button" onClick={onClose}>
              Cancel
            </button>
          )}
        </div>

      </form>

      {showList && (
        <>
          <hr />

          <h2>Expense List</h2>

          <table border="1" cellPadding="10">
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Amount</th>
                <th>Category</th>
                <th>Date</th>
                <th>Description</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {expenses.map((item) => (
                <tr key={item._id}>
                  <td>{item._id}</td>
                  <td>{item.title}</td>
                  <td>{item.amount}</td>
                  <td>{item.category}</td>
                  <td>{item.date?.slice(0, 10)}</td>
                  <td>{item.description}</td>

                  <td>
                    <button onClick={() => handleEdit(item)}>
                      Edit
                    </button>

                    <button onClick={() => handleDelete(item._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

    </div>
  );
}

export default ExpenseForm;