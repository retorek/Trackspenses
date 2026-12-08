// Form to record a new expense.
import React, { useState } from 'react';
import axios from 'axios';
import { FiPlusCircle } from 'react-icons/fi';
import { useToast } from '../ui/Toast';
import { getErrorMessage } from '../../utils';

const categories = [
  'Food',
  'Transport',
  'Bills',
  'Entertainment',
  'Health',
  'Groceries',
  'Clothes',
  'Utilities',
  'Savings',
  'Investment',
  'Miscellaneous',
];

const emptyExpense = { category: '', amount: '', description: '', date: '' };

export default function AddExpense({ onDataChanged }) {
  const [expense, setExpense] = useState(emptyExpense);
  const [saving, setSaving] = useState(false);
  const notify = useToast();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setExpense((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      const response = await axios.post('/api/expenses', expense);
      notify(response.data.message);
      setExpense(emptyExpense);
      // Tell the dashboard to reload the balance and expenses
      onDataChanged();
    } catch (error) {
      notify(getErrorMessage(error, 'Could not add the expense. Please try again.'), 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="card panel">
      <h3 className="card-title">
        <FiPlusCircle /> Add expense
      </h3>
      <form onSubmit={handleSubmit} className="form">
        <div className="field">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            name="category"
            className="input"
            value={expense.category}
            onChange={handleChange}
            required
          >
            <option value="" disabled>
              Select a category
            </option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="form-row">
          <div className="field">
            <label htmlFor="amount">Amount ($)</label>
            <input
              id="amount"
              type="number"
              name="amount"
              className="input"
              min="0.01"
              step="0.01"
              placeholder="0.00"
              value={expense.amount}
              onChange={handleChange}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="date">Date</label>
            <input
              id="date"
              type="date"
              name="date"
              className="input"
              value={expense.date}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="field">
          <label htmlFor="description">Description (optional)</label>
          <textarea
            id="description"
            name="description"
            className="input"
            placeholder="What was it for?"
            value={expense.description}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="btn btn-primary" disabled={saving}>
          <FiPlusCircle /> {saving ? 'Adding...' : 'Add expense'}
        </button>
      </form>
    </section>
  );
}
