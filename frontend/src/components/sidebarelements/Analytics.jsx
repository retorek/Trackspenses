// src/components/Analytics.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaChartLine } from 'react-icons/fa';
import ReactMarkdown from 'react-markdown';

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
          console.log(response.data.suggestions)
        } else {
          setMessage(response.data.message);
        }
      } catch (error) {
        setMessage('Error on retrieving analytics and suggestions.');
        console.error('Error fetching analytics:', error);
      }
    };
    console.log(suggestions)

    fetchAnalytics();
  }, []);

  return (
    <div className="analytics-container">
      <h3>Spending Analytics</h3>
      {message && <p>{message}</p>}
      <div className="insights">
        {insights.length > 0 ? (
          <div>
            <h4>Insights</h4>
            <ul>
              {insights.map((insight, index) => (
                <li key={index}>{insight}</li>
              ))}
            </ul>
            <h4>Suggestions</h4>
            <ReactMarkdown>{suggestions}</ReactMarkdown>
          </div>
        ) : (
          <p>No analytics available.</p>
        )}
      </div>
    </div>
  );
};

export default Analytics;
