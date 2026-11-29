import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import axios from 'axios';
import reportWebVitals from './reportWebVitals';

// One place for the API address: set REACT_APP_API_URL in production
axios.defaults.baseURL = process.env.REACT_APP_API_URL || 'http://localhost:8081';

// Send the login token with every request (also needed by the protected chatbot route)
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
      localStorage.clear();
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

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
