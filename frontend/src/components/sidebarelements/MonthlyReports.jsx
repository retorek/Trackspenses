import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaFileAlt } from 'react-icons/fa';
import '../../styles/MonthlyReportsStyle.css';

const MonthlyReports = () => {
  const [reports, setReports] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchReports = async () => {
      const token = localStorage.getItem('authToken');
      try {
        const response = await axios.get('http://localhost:8080/api/expenses/reports', {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (response.data.message === "Monthly reports retrieved successfully.") {
          setReports(response.data.reports);
        } else {
          setMessage(response.data.message);
        }
      } catch (error) {
        setMessage('Error on retrieving monthly reports.');
        console.error('Error fetching reports:', error);
      }
    };

    fetchReports();
  }, []);

  return (
    <div className="reports-card">
      <div className="reports-header">
        <h3>
          <FaFileAlt /> Monthly Reports
        </h3>
      </div>
      {message && <p className="reports-message">{message}</p>}
      <div className="reports-list">
        {reports.length > 0 ? (
          reports.map((report, index) => (
            <div key={index} className="report-card">
              <h4>{`Month: ${report.month}`}</h4>
              <p>
                <strong>Total Expenditure:</strong> ${report.totalSpent}
              </p>
              <p><strong>Categories:</strong></p>
              <ul className="categories-list">
                {Object.entries(report.categories).map(([category, data]) => (
                  <li key={category} className="category-item">
                    <span className="category-name">{category}</span>
                    <ul className="category-details">
                      <li><strong>Amount:</strong> ${data.amount.toFixed(2)}</li>
                      <li><strong>Percentage:</strong> {data.percentage.toFixed(2)}%</li>
                    </ul>
                  </li>
                ))}
              </ul>
            </div>
          ))
        ) : (
          <p className="no-reports">No reports available.</p>
        )}
      </div>
    </div>
  );
};

export default MonthlyReports;
