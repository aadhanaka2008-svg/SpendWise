import React, { useEffect, useState } from "react";
import { getExpenses } from "../api/expenseApi";
import "./SummaryCards.css";

function SummaryCards() {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await getExpenses();
        setExpenses(res.data);
      } catch (error) {
        console.log("Error loading expenses:", error);
      }
    };

    loadData();
  }, []);

  const total = expenses.reduce(
    (sum, item) => sum + Number(item.amount || 0), 0
  );

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlyTotal = expenses
    .filter(item => {
      const date = new Date(item.date);
      return (
        date.getMonth() === currentMonth &&
        date.getFullYear() === currentYear
      );
    })
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);

  return (
    <div className="summary-grid">
      <div className="summary-card purple">
        <p>Total Expenses</p>
        <h2>₹{total.toLocaleString("en-IN")}</h2>
        <span>All transactions</span>
      </div>

      <div className="summary-card teal">
        <p>Monthly Spending</p>
        <h2>₹{monthlyTotal.toLocaleString("en-IN")}</h2>
        <span>This month</span>
      </div>

      <div className="summary-card pink">
        <p>Transactions</p>
        <h2>{expenses.length}</h2>
        <span>Total records</span>
      </div>
    </div>
  );
}

export default SummaryCards;