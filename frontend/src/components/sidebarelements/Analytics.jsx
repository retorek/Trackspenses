// Spending analytics: facts calculated from the expenses, then advice based on them.
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FiActivity, FiAlertTriangle, FiInfo, FiThumbsUp, FiTrendingUp } from 'react-icons/fi';
import { EmptyState, ErrorState, Loading } from '../ui/PanelState';
import { formatMoney } from '../../utils';

const adviceIcons = {
  warning: FiAlertTriangle,
  tip: FiTrendingUp,
  good: FiThumbsUp,
  info: FiInfo,
};

// 12.5 -> "+$12.50", -3 -> "−$3.00"
const signedMoney = (value) => {
  if (value === 0) return formatMoney(0);
  return `${value > 0 ? '+' : '−'}${formatMoney(Math.abs(value))}`;
};

// Spending more is shown in red, spending less in green
const changeClass = (value) => (value > 0 ? 'is-up' : value < 0 ? 'is-down' : '');

const formatDays = (days) => {
  if (days < 1) return 'Under a day';
  return days === 1 ? '1 day' : `${days} days`;
};

// The figures shown at the top; "detail" explains where each one comes from
const buildFacts = (data) => {
  const { period } = data;
  const facts = [
    {
      label: 'Spent so far',
      value: formatMoney(data.spent),
      detail:
        data.change === null
          ? `No expenses in ${period.previousMonth} to compare with`
          : `${signedMoney(data.change)} compared with the same days last month`,
    },
    {
      label: 'Daily average',
      value: formatMoney(data.dailyAverage),
      detail: `Over ${period.day} days`,
    },
    {
      label: 'Expected this month',
      value: data.projected === null ? '—' : formatMoney(data.projected),
      detail:
        data.projected === null
          ? 'Needs 7 days and 3 expenses'
          : 'Bills and utilities counted once',
    },
    {
      label: 'Balance lasts',
      value: data.runwayDays === null ? '—' : formatDays(data.runwayDays),
      detail: `Current balance ${formatMoney(data.balance)}`,
    },
  ];

  if (data.largest) {
    facts.push({
      label: 'Largest expense',
      value: formatMoney(data.largest.amount),
      detail: data.largest.description || data.largest.category,
    });
  }
  if (data.setAside > 0) {
    facts.push({
      label: 'Set aside',
      value: formatMoney(data.setAside),
      detail: 'Savings and investments',
    });
  }
  return facts;
};

export default function Analytics() {
  const [response, setResponse] = useState(null); // { message, analytics?, advice? }
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    axios
      .get('/api/expenses/analytics')
      .then((result) => setResponse(result.data))
      .catch(() => setFailed(true));
  }, []);

  const renderContent = () => {
    if (failed) return <ErrorState>Could not retrieve your analytics.</ErrorState>;
    if (!response) return <Loading />;
    // Without expenses there is only an explanation message
    if (!response.analytics) {
      return (
        <EmptyState icon={FiActivity}>
          <p>{response.message}</p>
        </EmptyState>
      );
    }

    const { analytics, advice } = response;
    const { period } = analytics;

    return (
      <>
        <p className="text-muted">
          {period.month}, day 1 to {period.day}, compared with {period.previousMonth}, day 1
          to {period.comparedDays}. Savings and investments are not counted as spending.
        </p>

        <dl className="facts">
          {buildFacts(analytics).map((fact) => (
            <div key={fact.label} className="fact">
              <dt>{fact.label}</dt>
              <dd className="money">{fact.value}</dd>
              <dd className="fact-detail">{fact.detail}</dd>
            </div>
          ))}
        </dl>

        <h4>Advice</h4>
        <ul className="advice-list">
          {advice.map((item) => {
            const Icon = adviceIcons[item.level];
            return (
              <li key={item.title} className={`advice advice-${item.level}`}>
                <Icon aria-hidden="true" />
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.text}</p>
                  <small>Based on: {item.fact}</small>
                </div>
              </li>
            );
          })}
        </ul>

        {analytics.categories.length > 0 && (
          <>
            <h4>By category</h4>
            <div className="table-wrapper">
              <table className="comparison">
                <thead>
                  <tr>
                    <th scope="col">Category</th>
                    <th scope="col">So far</th>
                    <th scope="col">Last month</th>
                    <th scope="col">Change</th>
                  </tr>
                </thead>
                <tbody>
                  {analytics.categories.map((category) => (
                    <tr key={category.name}>
                      <th scope="row">{category.name}</th>
                      <td>{formatMoney(category.amount)}</td>
                      <td>
                        {category.previous === null ? '—' : formatMoney(category.previous)}
                      </td>
                      <td className={changeClass(category.change)}>
                        {category.change === null ? '—' : signedMoney(category.change)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </>
    );
  };

  return (
    <section className="card panel">
      <h3 className="card-title">
        <FiActivity /> Spending analytics
      </h3>
      {renderContent()}
    </section>
  );
}
