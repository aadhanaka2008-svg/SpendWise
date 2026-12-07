
import React from "react";

import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import SummaryCards from "../components/SummaryCards";
import BudgetTracker from "../components/BudgetTracker";

import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main">
        <Header />

        <h1>Dashboard</h1>

        <p className="welcome-text">
          Welcome back! Here's your expense overview.
        </p>

        <SummaryCards />

        <BudgetTracker />
      </main>
    </div>
  );
}

export default Dashboard;
