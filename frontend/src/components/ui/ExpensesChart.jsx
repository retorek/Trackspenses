import React, { useEffect, useState } from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

// Register necessary components for Chart.js
ChartJS.register(ArcElement, Tooltip, Legend);

const ExpensesChart = ({ expenses }) => {
  const [chartData, setChartData] = useState({});

  useEffect(() => {
    if (expenses && expenses.length > 0) {
      // Group the expenses by category and calculate the total amount for each category
      const categories = {};
      expenses.forEach((expense) => {
        if (categories[expense.category]) {
          categories[expense.category] += expense.amount;
        } else {
          categories[expense.category] = expense.amount;
        }
      });

      // Prepare data for the Pie chart
      const chartLabels = Object.keys(categories);
      const chartValues = Object.values(categories);

      setChartData({
        labels: chartLabels,
        datasets: [
          {
            data: chartValues,
            backgroundColor: [
              '#FF6384', '#36A2EB', '#FFCE56', '#FF9F40', '#4BC0C0', '#FFB6C1',
              '#8A2BE2', '#D2691E', '#FF7F50', '#32CD32'
            ],
            hoverBackgroundColor: [
              '#FF6384', '#36A2EB', '#FFCE56', '#FF9F40', '#4BC0C0', '#FFB6C1',
              '#8A2BE2', '#D2691E', '#FF7F50', '#32CD32'
            ],
          },
        ],
      });
    } else {
      // If no expenses, provide a default empty chart
      setChartData({
        labels: [],
        datasets: [
          {
            data: [],
            backgroundColor: [],
            hoverBackgroundColor: [],
          },
        ],
      });
    }
  }, [expenses]);

  return (
    <div>
      <h3>Expenses Breakdown by Category</h3>
      {expenses.length > 0 ? (
        <Pie data={chartData} />
      ) : (
        <p>No expenses available to display a chart.</p>
      )}
    </div>
  );
};

export default ExpensesChart;
