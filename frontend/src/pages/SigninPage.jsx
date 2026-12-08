// Sign in page.
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import AuthLayout from '../components/layouts/AuthLayout';
import { useToast } from '../components/ui/Toast';
import { getErrorMessage } from '../utils';

export default function SigninPage() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const navigate = useNavigate();
  const notify = useToast();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSending(true);
    try {
      const response = await axios.post('/api/login', formData);
      // The token identifies the user in the following requests
      localStorage.setItem('authToken', response.data.token);
      localStorage.setItem('id', response.data.user.id);
      notify(response.data.message);
      navigate('/profilemenupage');
    } catch (requestError) {
      setError(getErrorMessage(requestError, 'Login failed. Please try again.'));
      setSending(false);
    }
  };

  return (
    <AuthLayout
      title="Log in"
      subtitle="Welcome back!"
      asideTitle="Your money, in clear view"
      asideText="Follow your balance, record your expenses and get advice to spend smarter."
    >
      <form onSubmit={handleSubmit} className="form">
        {error && <p className="form-error" role="alert">{error}</p>}

        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            name="email"
            className="input"
            autoComplete="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            name="password"
            className="input"
            autoComplete="current-password"
            placeholder="Your password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary btn-block" disabled={sending}>
          {sending ? 'Connecting...' : 'Log in'}
        </button>
      </form>

      <p className="auth-switch">
        New here? <Link to="/signup">Create an account</Link>
      </p>
    </AuthLayout>
  );
}
