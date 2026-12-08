// This month's expenses, each with a delete button.
import React from 'react';
import { FiList, FiTrash2 } from 'react-icons/fi';
import { EmptyState, Loading } from '../ui/PanelState';
import { formatDate, formatMoney } from '../../utils';

// The rows themselves (also used by the category view)
export function ExpenseItems({ expenses, onDelete }) {
  return (
    <ul className="expense-list">
      {expenses.map((expense) => (
        <li key={expense._id} className="expense">
          <div className="expense-info">
            <span className="badge">{expense.category}</span>
            {expense.description && <p>{expense.description}</p>}
            <small>{formatDate(expense.date)}</small>
          </div>
          <strong className="expense-amount money">−{formatMoney(expense.amount)}</strong>
          <button
            type="button"
            className="icon-btn"
            aria-label={`Delete ${expense.category} expense`}
            onClick={() => onDelete(expense)}
          >
            <FiTrash2 />
          </button>
        </li>
      ))}
    </ul>
  );
}

export default function ExpenseList({ expenses, loading, onDelete }) {
  const renderContent = () => {
    if (loading) return <Loading />;
    if (expenses.length === 0) {
      return (
        <EmptyState>
          <p>No expenses this month yet.</p>
        </EmptyState>
      );
    }
    return <ExpenseItems expenses={expenses} onDelete={onDelete} />;
  };

  return (
    <section className="card panel">
      <h3 className="card-title">
        <FiList /> This month's expenses
      </h3>
      {renderContent()}
    </section>
  );
}
