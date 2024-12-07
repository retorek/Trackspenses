import React, { useState } from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import NavigationBar from "../components/layouts/NavigationBar";
import Footer from "../components/layouts/Footer";

// Register Chart.js components
ChartJS.register(ArcElement, Tooltip, Legend);

export default function ProfileMenuPage() {
  const [userData] = useState({
    name: "John Doe",
    balance: 2000,
    spendingCategories: {
      food: 40,
      education: 30,
      bills: 20,
      entertainment: 10,
    },
    highestSpending: [
      { item: "Food Groceries", amount: 500, status: "higher" },
      { item: "Electricity Bill", amount: 200, status: "lower" },
      { item: "Gas Consumption", amount: 150, status: "higher" },
    ],
  });

  const spendingData = {
    labels: ["Food", "Education", "Bills", "Entertainment"],
    datasets: [
      {
        label: "Spending Categorization",
        data: Object.values(userData.spendingCategories),
        backgroundColor: ["#34c759", "#007aff", "#ffcc00", "#ff3b30"],
      },
    ],
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif" }}>
      <NavigationBar />
      <div style={{ padding: "2rem", backgroundColor: "#f1f1f1", minHeight: "100vh" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h2>Welcome, {userData.name}!</h2>
            <h3>Balance: ${userData.balance}</h3>
          </div>
          <div>
            <button
              style={{
                padding: "0.5rem 1.5rem",
                backgroundColor: "#34c759",
                border: "none",
                color: "#fff",
                borderRadius: "4px",
              }}
            >
              Edit Profile
            </button>
          </div>
        </div>

        {/* Spending Categorization Chart */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "2rem",
            alignItems: "center",
          }}
        >
          <div style={{ width: "50%" }}>
            <h3>Spending Categorization</h3>
            <Doughnut data={spendingData} options={{ responsive: true }} />
          </div>

          {/* Highest Spending */}
          <div style={{ width: "45%" }}>
            <h3>Highest Spendings</h3>
            <ul style={{ listStyleType: "none", padding: 0 }}>
              {userData.highestSpending.map((spending, index) => (
                <li
                  key={index}
                  style={{
                    backgroundColor: "#fff",
                    margin: "0.5rem 0",
                    padding: "1rem",
                    borderRadius: "8px",
                    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                  }}
                >
                  <strong>{spending.item}</strong> - ${spending.amount}{" "}
                  <span
                    style={{
                      color: spending.status === "higher" ? "red" : "green",
                      fontWeight: "bold",
                    }}
                  >
                    {spending.status === "higher" ? "Higher Than Usual" : "Lower Than Usual"}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
