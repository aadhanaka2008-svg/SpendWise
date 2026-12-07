
import React, { useEffect, useState } from "react";
import { getExpenses } from "../api/expenseApi";
import "./SpendPaw.css";

function SpendPaw() {
  const [suggestion, setSuggestion] = useState(
    "Hello! I'm KawaiiBot, your smart money assistant! 💜"
  );

  useEffect(() => {
    const fetchSuggestion = async () => {
      try {
        const response = await getExpenses();

        const data = response.data;
        const expenses = Array.isArray(data)
          ? data
          : data.expenses || data.data || [];

        if (expenses.length === 0) {
          setSuggestion(
            "You haven't added expenses yet. Start tracking to receive smart money tips!"
          );
          return;
        }

        const totals = {};

        expenses.forEach((expense) => {
          const category = expense.category || "Other";
          const amount = Number(expense.amount) || 0;

          totals[category] = (totals[category] || 0) + amount;
        });

        const highest = Object.entries(totals).sort(
          (a, b) => b[1] - a[1]
        )[0];

        setSuggestion(
          `Your highest spending category is ${highest[0]} (₹${highest[1].toLocaleString("en-IN")}). Try setting a budget for this category!`
        );
      } catch (error) {
        console.error("KawaiiBot error:", error);

        setSuggestion(
          "Keep tracking your expenses. Small savings make a big difference! 💜"
        );
      }
    };

    fetchSuggestion();
  }, []);

  return (
    <div className="kawaii-container">
      <div className="kawaii-robot">🤖</div>

      <div className="kawaii-content">
        <h2>Hello! I'm KawaiiBot 💜</h2>
        <p>{suggestion}</p>
      </div>
    </div>
  );
}

export default SpendPaw;
