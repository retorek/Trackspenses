// src/components/MonthlyReports.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaFileAlt } from 'react-icons/fa';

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

        console.log(response.data.reports)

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
    <div className="reports-container">
      <h3>Monthly Reports</h3>
      {message && <p>{message}</p>}
      <div className="reports-list">
        {reports.length > 0 ? (
          reports.map((report, index) => (
            <div key={index} className="report-card">
              <h4>{`Month: ${report.month}`}</h4>
              <p><strong>Total Expenditure:</strong> ${report.totalSpent}</p>
              <p><strong>Categories:</strong></p>
              <ul>
                            {Object.entries(report.categories).map(([category, data]) => (
                                <li>
                                    {category}
                                    <ul>
                                        <li>
                                            {data.amount.toFixed(2)}$
                                        </li>
                                        <li>
                                            {data.percentage.toFixed(2)}%
                                        </li>
                                    </ul>
                                </li>
                            ))}
                        </ul>
            </div>
          ))
        ) : (
          <p>No reports available.</p>
        )}
      </div>
    </div>
  );
};

export default MonthlyReports;
