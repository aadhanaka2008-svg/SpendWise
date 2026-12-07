
import React, { useEffect, useState } from "react";
import { getExpenses } from "../api/expenseApi";
import "./BudgetTracker.css";

function BudgetTracker() {
  const [expenses, setExpenses] = useState([]);
  const [budget, setBudget] = useState(() => {
    return Number(localStorage.getItem("spendwiseBudget")) || 10000;
  });
  const [budgetInput, setBudgetInput] = useState(String(budget));
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    const loadExpenses = async () => {
      try {
        const res = await getExpenses();
        setExpenses(res.data || []);
      } catch (error) {
        console.log("Error loading budget expenses:", error);
      } finally {
        setLoading(false);
      }
    };

    loadExpenses();
  }, []);

  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();

  const monthlySpending = expenses
    .filter((expense) => {
      if (!expense.date) return false;

      const date = new Date(
        `${String(expense.date).slice(0, 10)}T00:00:00`
      );

      return (
        date.getMonth() === currentMonth &&
        date.getFullYear() === currentYear
      );
    })
    .reduce(
      (total, expense) => total + (Number(expense.amount) || 0),
      0
    );

  const remaining = budget - monthlySpending;
  const percentage =
    budget > 0 ? (monthlySpending / budget) * 100 : 0;

  const progress = Math.min(percentage, 100);

  let face = "😄";
  let mood = "Happy";
  let message = "Great job! Keep saving!";
  let moodClass = "happy";

  if (percentage >= 100) {
    face = "😭";
    mood = "Over Budget";
    message = "Oops! You've exceeded your monthly budget.";
    moodClass = "sad";
  } else if (percentage >= 70) {
    face = "😟";
    mood = "Be Careful";
    message = "You're getting close to your budget limit!";
    moodClass = "worried";
  }

  const saveBudget = () => {
    const newBudget = Number(budgetInput);

    if (!newBudget || newBudget <= 0) {
      alert("Please enter a valid budget amount.");
      return;
    }

    setBudget(newBudget);
    localStorage.setItem("spendwiseBudget", String(newBudget));
    setEditing(false);
  };

  const formatAmount = (amount) =>
    `₹${Number(amount).toLocaleString("en-IN")}`;

  if (loading) {
    return <div className="budget-loading">Loading budget...</div>;
  }

  return (
    <section className="budget-section">

      <div className="budget-heading">
        <div>
          <h2>Monthly Budget</h2>
          <p>Keep track of your monthly spending</p>
        </div>

        <span className="budget-month">
          {today.toLocaleString("en-IN", {
            month: "long",
            year: "numeric"
          })}
        </span>
      </div>

      <div className="budget-card">

        <div className="budget-top">
          <div>
            <p className="budget-label">Your Monthly Budget</p>
            <h3>{formatAmount(budget)}</h3>
          </div>

          <button
            type="button"
            className="budget-edit-btn"
            onClick={() => {
              setBudgetInput(String(budget));
              setEditing(!editing);
            }}
          >
            {editing ? "Cancel" : "✏️ Edit Budget"}
          </button>
        </div>

        {editing && (
          <div className="budget-edit-area">
            <input
              type="number"
              min="1"
              placeholder="Enter monthly budget"
              value={budgetInput}
              onChange={(e) => setBudgetInput(e.target.value)}
            />

            <button
              type="button"
              onClick={saveBudget}
            >
              Save Budget
            </button>
          </div>
        )}

        <div className="budget-details">
          <div>
            <span>Spent</span>
            <strong>{formatAmount(monthlySpending)}</strong>
          </div>

          <div>
            <span>{remaining >= 0 ? "Remaining" : "Exceeded by"}</span>
            <strong className={remaining >= 0 ? "remaining-amount" : "exceeded-amount"}>
              {formatAmount(Math.abs(remaining))}
            </strong>
          </div>
        </div>

        <div className="budget-progress-info">
          <span>Budget Used</span>
          <strong>{percentage.toFixed(1)}%</strong>
        </div>

        <div
          className="budget-progress-track"
          role="progressbar"
          aria-valuenow={Math.min(percentage, 100)}
          aria-valuemin="0"
          aria-valuemax="100"
        >
          <div
            className={`budget-progress-fill ${moodClass}`}
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className={`budget-mascot ${moodClass}`}>
          <div className="mascot-face">
            <span className="mascot-emoji">{face}</span>
          </div>

          <div className="mascot-message">
            <h3>{mood}</h3>
            <p>{message}</p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default BudgetTracker;
