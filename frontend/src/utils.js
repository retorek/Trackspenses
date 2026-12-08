// Small helpers shared by several screens.
import { jwtDecode } from 'jwt-decode';

// Address of the backend: set REACT_APP_API_URL in production
export const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8081';

// 1234.5 -> "$1,234.50"
export const formatMoney = (amount) =>
  Number(amount || 0).toLocaleString('en-US', { style: 'currency', currency: 'USD' });

// Expense dates are stored at midnight UTC, so they are shown in UTC to keep the same day
export const formatDate = (date) =>
  new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });

// Uploaded files are named "userId-YYYY-MM-DDT...ext" and stored in uploads/userId/date/
export const getFileUrl = (fileName) => {
  const [userId, year, month, dayAndTime] = fileName.split('-');
  const day = dayAndTime.split('T')[0];
  return `${API_URL}/uploads/${userId}/${year}-${month}-${day}/${fileName}`;
};

// Message sent by the backend, or a fallback when there is none
export const getErrorMessage = (error, fallback) => error.response?.data?.message || fallback;

// Who is signed in, read from the saved token (only for display: the backend checks rights)
export const getSession = () => {
  const token = localStorage.getItem('authToken');
  if (!token) return { isLoggedIn: false, isAdmin: false, userId: null };
  try {
    const { id, role } = jwtDecode(token);
    return { isLoggedIn: true, isAdmin: role === 'admin', userId: id };
  } catch {
    clearSession(); // a damaged token is useless: forget it
    return { isLoggedIn: false, isAdmin: false, userId: null };
  }
};

export const clearSession = () => {
  localStorage.removeItem('authToken');
  localStorage.removeItem('id');
};
