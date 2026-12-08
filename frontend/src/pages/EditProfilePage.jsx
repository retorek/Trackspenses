// Change the user name and/or the password.
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import AuthLayout from '../components/layouts/AuthLayout';
import { useToast } from '../components/ui/Toast';
import { getErrorMessage, getSession } from '../utils';

export default function EditProfilePage() {
  const [formData, setFormData] = useState({ name: '', oldPassword: '', newPassword: '' });
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const navigate = useNavigate();
  const notify = useToast();

  // Signed-in users only; the current name is filled in
  useEffect(() => {
    if (!getSession().isLoggedIn) {
      navigate('/signin', { replace: true });
      return;
    }
    axios
      .get('/api/users/me')
      .then((response) => setFormData((data) => ({ ...data, name: response.data.user.name })))
      .catch(() => setError('Could not load your profile.'));
  }, [navigate]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };

  // The two password fields go together: both filled or both empty
  const changingPassword = Boolean(formData.oldPassword || formData.newPassword);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSending(true);
    try {
      const response = await axios.put('/api/users/me', formData);
      notify(response.data.message);
      setFormData({ name: response.data.user.name, oldPassword: '', newPassword: '' });
    } catch (requestError) {
      setError(getErrorMessage(requestError, 'Could not update your information.'));
    } finally {
      setSending(false);
    }
  };

  return (
    <AuthLayout
      title="Edit your profile"
      subtitle="Leave the password fields empty to keep your password."
      asideTitle="Your account"
      asideText="Keep your name up to date and protect your account with a strong password."
    >
      <form onSubmit={handleSubmit} className="form">
        {error && <p className="form-error" role="alert">{error}</p>}

        <div className="field">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            className="input"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="oldPassword">Current password</label>
          <input
            id="oldPassword"
            type="password"
            name="oldPassword"
            className="input"
            autoComplete="current-password"
            value={formData.oldPassword}
            onChange={handleChange}
            required={changingPassword}
          />
        </div>

        <div className="field">
          <label htmlFor="newPassword">New password</label>
          <input
            id="newPassword"
            type="password"
            name="newPassword"
            className="input"
            autoComplete="new-password"
            minLength={6}
            value={formData.newPassword}
            onChange={handleChange}
            required={changingPassword}
          />
          <span className="field-hint">At least 6 characters</span>
        </div>

        <button type="submit" className="btn btn-primary btn-block" disabled={sending}>
          {sending ? 'Saving...' : 'Save changes'}
        </button>
      </form>

      <p className="auth-switch">
        <Link to="/profilemenupage">Back to dashboard</Link>
      </p>
    </AuthLayout>
  );
}
