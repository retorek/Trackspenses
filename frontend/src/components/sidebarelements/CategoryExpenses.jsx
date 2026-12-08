// The expenses of one month, grouped by category. Selecting a category filters the list.
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FiChevronLeft, FiChevronRight, FiPieChart } from 'react-icons/fi';
import { EmptyState, ErrorState, Loading } from '../ui/PanelState';
import { ExpenseItems } from './ExpenseList';
import { formatMoney } from '../../utils';

const ALL = 'All';

// First day of the month that is "offset" months away from the current one
const monthStart = (offset) => {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth() + offset, 1);
};

// Date range of a month in the format expected by the server (YYYY-MM-DD)
const monthRange = (start) => {
  const month = String(start.getMonth() + 1).padStart(2, '0');
  const lastDay = new Date(start.getFullYear(), start.getMonth() + 1, 0).getDate();
  return {
    from: `${start.getFullYear()}-${month}-01`,
    to: `${start.getFullYear()}-${month}-${lastDay}`,
  };
};

// Totals per category, biggest first
const groupByCategory = (expenses) => {
  const groups = {};
  expenses.forEach(({ category, amount }) => {
    if (!groups[category]) groups[category] = { name: category, total: 0, count: 0 };
    groups[category].total += amount;
    groups[category].count += 1;
  });
  return Object.values(groups).sort((a, b) => b.total - a.total);
};

// refreshKey changes when an expense is deleted, which reloads the month
export default function CategoryExpenses({ refreshKey, onDelete }) {
  const [offset, setOffset] = useState(0); // 0 = current month, -1 = previous one
  const [selected, setSelected] = useState(ALL);
  const [result, setResult] = useState({ offset: null, expenses: [], failed: false });

  useEffect(() => {
    // Ignore the answer if another month was chosen in the meantime
    let outdated = false;
    axios
      .get('/api/expenses', { params: monthRange(monthStart(offset)) })
      .then((response) => {
        if (outdated) return;
        const expenses = [...response.data.expenses].sort(
          (a, b) => new Date(b.date) - new Date(a.date)
        );
        setResult({ offset, expenses, failed: false });
      })
      .catch(() => {
        if (!outdated) setResult({ offset, expenses: [], failed: true });
      });
    return () => {
      outdated = true;
    };
  }, [offset, refreshKey]);

  const loading = result.offset !== offset;
  const { expenses } = result;
  const categories = groupByCategory(expenses);
  const total = categories.reduce((sum, category) => sum + category.total, 0);
  // Fall back to "All" when the chosen category has nothing in this month
  const active = categories.some((category) => category.name === selected) ? selected : ALL;
  const shown = active === ALL ? expenses : expenses.filter((e) => e.category === active);
  const monthLabel = monthStart(offset).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const renderTile = (name, amount, count) => (
    <li key={name}>
      <button
        type="button"
        className={`category-tile ${active === name ? 'is-active' : ''}`}
        aria-pressed={active === name}
        onClick={() => setSelected(name)}
      >
        <span className="category-name">{name}</span>
        <strong className="money">{formatMoney(amount)}</strong>
        <small>
          {count} {count === 1 ? 'expense' : 'expenses'} ·{' '}
          {total > 0 ? Math.round((amount / total) * 100) : 0}%
        </small>
        <span className="bar" aria-hidden="true">
          <span style={{ width: `${total > 0 ? (amount / total) * 100 : 0}%` }} />
        </span>
      </button>
    </li>
  );

  const renderContent = () => {
    if (loading) return <Loading />;
    if (result.failed) return <ErrorState>Could not load your expenses.</ErrorState>;
    if (expenses.length === 0) {
      return (
        <EmptyState icon={FiPieChart}>
          <p>No expenses in {monthLabel}.</p>
        </EmptyState>
      );
    }
    return (
      <>
        <ul className="category-grid">
          {renderTile(ALL, total, expenses.length)}
          {categories.map((category) =>
            renderTile(category.name, category.total, category.count)
          )}
        </ul>
        <h4>{active === ALL ? 'All expenses' : `${active} expenses`}</h4>
        <ExpenseItems expenses={shown} onDelete={onDelete} />
      </>
    );
  };

  return (
    <section className="card panel">
      <h3 className="card-title">
        <FiPieChart /> Expenses by category
      </h3>

      <div className="month-nav">
        <button
          type="button"
          className="btn btn-outline btn-small"
          aria-label="Previous month"
          onClick={() => setOffset(offset - 1)}
        >
          <FiChevronLeft />
        </button>
        <strong aria-live="polite">{monthLabel}</strong>
        <button
          type="button"
          className="btn btn-outline btn-small"
          aria-label="Next month"
          disabled={offset === 0}
          onClick={() => setOffset(offset + 1)}
        >
          <FiChevronRight />
        </button>
      </div>

      {renderContent()}
    </section>
  );
}
