import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaChartLine } from 'react-icons/fa';
import ReactMarkdown from 'react-markdown';
import '../../styles/AnalyticsStyle.css';

const Analytics = () => {
  const [insights, setInsights] = useState([]);
  const [suggestions, setSuggestions] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchAnalytics = async () => {
      const token = localStorage.getItem('authToken');
      try {
        const response = await axios.get('http://localhost:8080/api/expenses/analytics', {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (response.data.message === "Analytics and suggestions based on month-to-month spending.") {
          setInsights(response.data.analytics);
          setSuggestions(response.data.suggestions);
        } else {
          setMessage(response.data.message);
        }
      } catch (error) {
        setMessage('Error on retrieving analytics and suggestions.');
        console.error('Error fetching analytics:', error);
      }
    };

    fetchAnalytics();
  }, []);

  return (
    <div className="analytics-container">
      <div className="analytics-card">
        <h3 className="analytics-header">
          <FaChartLine /> Spending Analytics
        </h3>
        {message && <p className="analytics-message">{message}</p>}
        <div className="analytics-content">
          {insights.length > 0 ? (
            <div className="analytics-details">
              <h4>Insights</h4>
              <ul className="insights-list">
                {insights.map((insight, index) => (
                  <li key={index} className="insight-item">{insight}</li>
                ))}
              </ul>
              <h4>Suggestions</h4>
              <ReactMarkdown className="suggestions-text">{suggestions}</ReactMarkdown>
            </div>
          ) : (
            <p className="no-analytics">No analytics available.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Analytics;

