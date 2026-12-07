import React, { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts";

import { getExpenses } from "../api/expenseApi";
import "./ExpenseCharts.css";

const COLORS = [
  "#8063d6",
  "#ff9f9f",
  "#63c7b2",
  "#f5bd5b",
  "#65a8e8",
  "#d78bdc",
  "#8bcf75",
  "#f28b60"
];

function ExpenseCharts() {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const response = await getExpenses();
      setExpenses(response.data);
    } catch (error) {
      console.error("Error fetching expenses:", error);
    }
  };

  // Category-wise total for pie chart
  const categoryTotals = {};

  expenses.forEach((expense) => {
    const category = expense.category || "Other";
    categoryTotals[category] =
      (categoryTotals[category] || 0) + Number(expense.amount || 0);
  });

  const categoryData = Object.keys(categoryTotals).map((category) => ({
    name: category,
    value: categoryTotals[category]
  }));

  // Give every category one consistent colour
  const categoryColors = {};

  categoryData.forEach((item, index) => {
    categoryColors[item.name] = COLORS[index % COLORS.length];
  });

  // Read dates and find the first and last month
  const validExpenses = expenses
    .map((expense) => {
      const dateText = String(expense.date || "").slice(0, 10);
      const [year, month] = dateText.split("-").map(Number);

      if (!year || !month || month < 1 || month > 12) {
        return null;
      }

      return {
        year,
        month,
        amount: Number(expense.amount || 0),
        category: expense.category || "Other"
      };
    })
    .filter(Boolean);

  let monthlyData = [];

  if (validExpenses.length > 0) {
    const monthNumbers = validExpenses.map(
      (item) => item.year * 12 + item.month - 1
    );

    const firstMonth = Math.min(...monthNumbers);
    const lastMonth = Math.max(...monthNumbers);

    for (let current = firstMonth; current <= lastMonth; current++) {
      const year = Math.floor(current / 12);
      const monthIndex = current % 12;

      const date = new Date(year, monthIndex, 1);

      const monthEntry = {
        name: date.toLocaleString("en-IN", {
          month: "short"
        }) + " " + String(year).slice(-2)
      };

      categoryData.forEach((item) => {
        monthEntry[item.name] = 0;
      });

      validExpenses.forEach((expense) => {
        if (
          expense.year === year &&
          expense.month === monthIndex + 1
        ) {
          monthEntry[expense.category] += expense.amount;
        }
      });

      monthlyData.push(monthEntry);
    }
  }

  return (
    <div className="charts-container">
      <div className="chart-card">
        <h3>Expense by Category 🥧</h3>

        {categoryData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                {categoryData.map((entry) => (
                  <Cell
                    key={entry.name}
                    fill={categoryColors[entry.name]}
                  />
                ))}
              </Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <p>No expense data available.</p>
        )}
      </div>

      <div className="chart-card">
        <h3>Monthly Category Spending 📊</h3>

        {monthlyData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="name" />
              <YAxis />

              <Tooltip />
              <Legend />

              {categoryData.map((item) => (
                <Bar
                  key={item.name}
                  dataKey={item.name}
                  stackId="a"
                  fill={categoryColors[item.name]}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <p>No monthly expense data available.</p>
        )}
      </div>
    </div>
  );
}

export default ExpenseCharts;