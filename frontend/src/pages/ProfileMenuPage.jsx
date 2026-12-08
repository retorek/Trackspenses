// User dashboard: summary figures, side menu and the selected panel.
import React, { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import PageLayout from '../components/layouts/PageLayout';
import SideBar from '../components/layouts/SideBar';
import AddExpense from '../components/sidebarelements/AddExpense';
import UpdateBalance from '../components/sidebarelements/UpdateBalance';
import MonthlyReports from '../components/sidebarelements/MonthlyReports';
import Analytics from '../components/sidebarelements/Analytics';
import Requests from '../components/sidebarelements/Requests';
import ExpenseList from '../components/sidebarelements/ExpenseList';
import CategoryExpenses from '../components/sidebarelements/CategoryExpenses';
import Modal from '../components/ui/Modal';
import { useToast } from '../components/ui/Toast';
import { clearSession, formatMoney, getErrorMessage, getSession } from '../utils';
import '../styles/Dashboard.css';

export default function ProfileMenuPage() {
  const [user, setUser] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | ready | error
  const [activePanel, setActivePanel] = useState('addExpense');
  // What is waiting for confirmation: { type: 'expense', expense } or { type: 'account' }
  const [pending, setPending] = useState(null);
  // Increased after a deletion, so that the category view reloads too
  const [deletions, setDeletions] = useState(0);
  const navigate = useNavigate();
  const notify = useToast();

  // Loads the balance and this month's expenses (also called after every change)
  const loadData = useCallback(async () => {
    try {
      const [userResponse, expenseResponse] = await Promise.all([
        axios.get('/api/users/me'),
        axios.get('/api/expenses'),
      ]);
      setUser(userResponse.data.user);
      // Newest expense first
      setExpenses(
        [...expenseResponse.data.expenses].sort((a, b) => new Date(b.date) - new Date(a.date))
      );
      setStatus('ready');
    } catch (error) {
      console.error('Error loading the dashboard:', error);
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    if (!getSession().isLoggedIn) {
      navigate('/signin', { replace: true });
      return;
    }
    loadData();
  }, [navigate, loadData]);

  const handleLogout = () => {
    clearSession();
    notify('You have been logged out.');
    navigate('/signin');
  };

  const deleteExpense = async (expense) => {
    try {
      const response = await axios.delete('/api/expenses', { data: { id: expense._id } });
      notify(response.data.message);
      setDeletions((count) => count + 1);
      loadData();
    } catch (error) {
      notify(getErrorMessage(error, 'Could not delete the expense.'), 'error');
    }
  };

  const deleteAccount = async () => {
    try {
      const response = await axios.delete('/api/users');
      clearSession();
      notify(response.data.message);
      navigate('/signin');
    } catch (error) {
      notify(getErrorMessage(error, 'Could not delete the account.'), 'error');
    }
  };

  const confirmPending = () => {
    if (pending.type === 'expense') deleteExpense(pending.expense);
    else deleteAccount();
    setPending(null);
  };

  const monthTotal = expenses.reduce((total, expense) => total + expense.amount, 0);
  const month = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const renderPanel = () => {
    switch (activePanel) {
      case 'updateBalance':
        return <UpdateBalance onDataChanged={loadData} />;
      case 'categories':
        return (
          <CategoryExpenses
            refreshKey={deletions}
            onDelete={(expense) => setPending({ type: 'expense', expense })}
          />
        );
      case 'monthlyReports':
        return <MonthlyReports />;
      case 'analytics':
        return <Analytics />;
      case 'requests':
        return <Requests />;
      default:
        return <AddExpense onDataChanged={loadData} />;
    }
  };

  // The expense list sits next to the two panels that change it
  const showExpenses = activePanel === 'addExpense' || activePanel === 'updateBalance';

  return (
    <PageLayout>
      <header className="page-header dashboard-header">
        <div className="container">
          <h1>{user ? `Welcome, ${user.name}` : 'Welcome'}</h1>
          <p>Here is your overview for {month}.</p>
        </div>
      </header>

      <div className="container">
        {status === 'error' && (
          <p className="form-error dashboard-error" role="alert">
            Could not load your data. Please check that the server is running and refresh the page.
          </p>
        )}

        <section className="stats" aria-label="Summary">
          <article className="stat stat-main">
            <span>Current balance</span>
            <strong className="money">{user ? formatMoney(user.balance) : '—'}</strong>
          </article>
          <article className="stat">
            <span>Spent this month</span>
            <strong className="money">{status === 'ready' ? formatMoney(monthTotal) : '—'}</strong>
          </article>
          <article className="stat">
            <span>Expenses this month</span>
            <strong>{status === 'ready' ? expenses.length : '—'}</strong>
          </article>
        </section>

        <div className="dashboard">
          <SideBar
            activePanel={activePanel}
            onSelect={setActivePanel}
            onLogout={handleLogout}
            onDeleteAccount={() => setPending({ type: 'account' })}
          />

          <div className={`dashboard-content ${showExpenses ? 'has-list' : ''}`}>
            {renderPanel()}
            {showExpenses && (
              <ExpenseList
                expenses={expenses}
                loading={status === 'loading'}
                onDelete={(expense) => setPending({ type: 'expense', expense })}
              />
            )}
          </div>
        </div>
      </div>

      {pending && (
        <Modal
          title={pending.type === 'expense' ? 'Delete this expense?' : 'Delete your account?'}
          onClose={() => setPending(null)}
          actions={
            <>
              <button type="button" className="btn btn-outline" onClick={() => setPending(null)}>
                Cancel
              </button>
              <button type="button" className="btn btn-danger" onClick={confirmPending}>
                Delete
              </button>
            </>
          }
        >
          <p className="text-muted">
            {pending.type === 'expense'
              ? `${pending.expense.category}: ${formatMoney(pending.expense.amount)} will be returned to your balance.`
              : 'Your expenses, reports and requests will be permanently removed.'}
          </p>
        </Modal>
      )}
    </PageLayout>
  );
}
