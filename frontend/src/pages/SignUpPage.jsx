// Account creation page.
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import AuthLayout from '../components/layouts/AuthLayout';
import { useToast } from '../components/ui/Toast';
import { getErrorMessage } from '../utils';

const fields = [
  { name: 'name', label: 'Name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'password', label: 'Password', type: 'password', autoComplete: 'new-password', hint: 'At least 6 characters' },
  { name: 'confirmPassword', label: 'Confirm password', type: 'password', autoComplete: 'new-password' },
];

export default function SignUpPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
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

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSending(true);
    try {
      const { name, email, password } = formData;
      const response = await axios.post('/api/signup', { name, email, password });
      notify(response.data.message);
      navigate('/signin');
    } catch (requestError) {
      setError(getErrorMessage(requestError, 'There was an error. Please try again.'));
      setSending(false);
    }
  };

  return (
    <AuthLayout
      title="Sign up"
      subtitle="Happy to get you on board!"
      asideTitle="Start your journey"
      asideText="Create a free account to track your expenses and reach your budget goals."
    >
      <form onSubmit={handleSubmit} className="form">
        {error && <p className="form-error" role="alert">{error}</p>}

        {fields.map(({ name, label, hint, ...inputProps }) => (
          <div className="field" key={name}>
            <label htmlFor={name}>{label}</label>
            <input
              id={name}
              name={name}
              className="input"
              value={formData[name]}
              onChange={handleChange}
              minLength={name === 'password' ? 6 : undefined}
              required
              {...inputProps}
            />
            {hint && <span className="field-hint">{hint}</span>}
          </div>
        ))}

        <button type="submit" className="btn btn-primary btn-block" disabled={sending}>
          {sending ? 'Creating account...' : 'Create account'}
        </button>
      </form>

      <p className="auth-switch">
        Already registered? <Link to="/signin">Log in</Link>
      </p>
    </AuthLayout>
  );
}
