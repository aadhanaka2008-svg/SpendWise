
import React from "react";

import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import ExpenseCharts from "../components/ExpenseCharts";
import SpendPaw from "../components/SpendPaw";

import "./Dashboard.css";

function Analytics() {
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main">
        <Header />

        <h1>Analytics</h1>

        <p className="welcome-text">
          Understand your spending patterns and track your expenses.
        </p>

        <SpendPaw />

        <ExpenseCharts />
      </main>
    </div>
  );
}

export default Analytics;
