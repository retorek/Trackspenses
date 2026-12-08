// Add money to (or remove money from) the balance.
import React, { useState } from 'react';
import axios from 'axios';
import { FiDollarSign } from 'react-icons/fi';
import { useToast } from '../ui/Toast';
import { getErrorMessage } from '../../utils';

export default function UpdateBalance({ onDataChanged }) {
  const [amount, setAmount] = useState('');
  const [saving, setSaving] = useState(false);
  const notify = useToast();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      const response = await axios.put('/api/users/updateBalance', {
        operation: parseFloat(amount),
      });
      notify(response.data.message);
      setAmount('');
      onDataChanged(); // reload the balance shown on the dashboard
    } catch (error) {
      notify(getErrorMessage(error, 'Could not update the balance.'), 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="card panel">
      <h3 className="card-title">
        <FiDollarSign /> Update balance
      </h3>
      <form onSubmit={handleSubmit} className="form">
        <div className="field">
          <label htmlFor="balance">Amount ($)</label>
          <input
            id="balance"
            type="number"
            step="0.01"
            className="input"
            placeholder="e.g. 500 or -50"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            required
          />
          <span className="field-hint">
            A positive number adds money, a negative number removes it.
          </span>
        </div>
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? 'Updating...' : 'Update balance'}
        </button>
      </form>
    </section>
  );
}
