import React from 'react';
import ReactDOM from 'react-dom/client';
import axios from 'axios';
// Shared styles must be imported before App, so that page styles can override them
import './styles/theme.css';
import './styles/ui.css';
import App from './App';
import { API_URL, clearSession } from './utils';

// Every request goes to the backend address defined in utils.js
axios.defaults.baseURL = API_URL;

// Send the login token with every request
axios.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token && !config.headers.Authorization) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// If the token expired or is invalid, log out and go to the sign-in page.
// Login/sign-up answers are ignored: a wrong password is also a 401.
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    const url = error.config?.url || '';
    const isAuthCall = url.includes('/api/login') || url.includes('/api/signup');
    // Only for signed-in users: visitors keep their page (e.g. when trying the chatbot)
    const wasSignedIn = Boolean(localStorage.getItem('authToken'));
    if (error.response?.status === 401 && !isAuthCall && wasSignedIn) {
      clearSession();
      window.location.href = '/signin';
    }
    return Promise.reject(error);
  }
);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
