// One report per month with the share of each category.
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FiBarChart2 } from 'react-icons/fi';
import { EmptyState, ErrorState, Loading } from '../ui/PanelState';
import { formatMoney } from '../../utils';

// "January - 2026" -> a date, used to show the newest month first
const monthToDate = (month) => new Date(month.replace(' - ', ' 1, '));

export default function MonthlyReports() {
  const [reports, setReports] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | ready | error

  useEffect(() => {
    axios
      .get('/api/expenses/reports')
      .then((response) => {
        setReports(
          [...response.data.reports].sort((a, b) => monthToDate(b.month) - monthToDate(a.month))
        );
        setStatus('ready');
      })
      .catch(() => setStatus('error'));
  }, []);

  const renderContent = () => {
    if (status === 'loading') return <Loading />;
    if (status === 'error') return <ErrorState>Could not load your monthly reports.</ErrorState>;
    if (reports.length === 0) {
      return (
        <EmptyState icon={FiBarChart2}>
          <p>No reports yet. Add an expense to create your first one.</p>
        </EmptyState>
      );
    }
    return (
      <div className="reports">
        {reports.map((report) => (
          <article key={report._id} className="report">
            <header className="report-header">
              <h4>{report.month.replace(' - ', ' ')}</h4>
              <strong className="money">{formatMoney(report.totalSpent)}</strong>
            </header>
            <ul className="bars">
              {Object.entries(report.categories)
                .sort(([, a], [, b]) => b.amount - a.amount)
                .map(([category, data]) => (
                  <li key={category}>
                    <div className="bar-label">
                      <span>{category}</span>
                      <span className="money">
                        {formatMoney(data.amount)} · {data.percentage.toFixed(1)}%
                      </span>
                    </div>
                    <div className="bar" aria-hidden="true">
                      <span style={{ width: `${data.percentage}%` }} />
                    </div>
                  </li>
                ))}
            </ul>
          </article>
        ))}
      </div>
    );
  };

  return (
    <section className="card panel">
      <h3 className="card-title">
        <FiBarChart2 /> Monthly reports
      </h3>
      {renderContent()}
    </section>
  );
}
