import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import AddExpense from '../components/sidebarelements/AddExpense';
import UpdateBalance from '../components/sidebarelements/UpdateBalance';
import UpdateInfo from '../components/sidebarelements/handleUpdateInfo';
import Footer from '../components/layouts/Footer';
import NavigationBar from '../components/layouts/NavigationBar';
import SideBar from '../components/layouts/SideBar'; // Import the Sidebar

const ProfileMenuPage = () => {
  const [userData, setUserData] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [balance, setBalance] = useState(0);
  const [activeComponent, setActiveComponent] = useState('addExpense'); // To manage the active component

  const navigate = useNavigate();

  // Fetch user data (balance and expenses)
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem('authToken'); // Retrieve token
        if (!token) {
          console.error("No token found. User not authenticated.");
          alert("You are not authenticated. Please log in.");
          navigate('/signin');
          return;
        }

        // Fetch user balance and data
        const response = await axios.get("http://localhost:8080/api/users/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        console.log("User data response:", response.data); // Debug the user data response
        setUserData(response.data.user);
        setBalance(response.data.user.balance);

        // Fetch user expenses
        const res = await axios.get("http://localhost:8080/api/expenses", {
          headers: { Authorization: `Bearer ${token}` },
        });
        console.log("Expenses response:", res.data); // Debug the expenses response

        if (res.data.expenses && res.data.expenses.length > 0) {
          setExpenses(res.data.expenses);
        } else {
          setExpenses([]);
          console.log("No expenses found.");
        }
      } catch (error) {
        console.error('Error fetching user data:', error.response ? error.response.data : error.message);
        alert(
          error.response && error.response.data && error.response.data.message
            ? error.response.data.message
            : 'Could not fetch user data'
        );
      }
    };

    fetchUserData();
  }, [navigate]);

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem('authToken'); // Clear token
    localStorage.removeItem('id'); // Clear user ID
    alert('You have been logged out.');
    navigate('/signin'); // Redirect to login page
  };

  const handleDeleteAccount = async () => {
    const token = localStorage.getItem('authToken');
    try {
      const response = await axios.delete('http://localhost:8080/api/users', {
        headers: { Authorization: `Bearer ${token}` },
      });

      alert(response.data.message); // Show the success message
      localStorage.removeItem('authToken'); // Clear the token from localStorage
      localStorage.removeItem('id'); // Clear the user ID from localStorage
      navigate('/signin'); // Redirect to the login page after successful deletion
    } catch (error) {
      console.error('Error deleting account:', error);
      alert(error.response?.data?.message || 'Could not delete the account.');
    }
  };

  // Delete expense function
  const handleDeleteExpense = async (expenseId) => {
    const token = localStorage.getItem('authToken');
    try {
      const response = await axios.delete(`http://localhost:8080/api/expenses`, {
        headers: { Authorization: `Bearer ${token}` },
        data: { id: expenseId }, // Pass the expense ID in the request body
      });

      alert(response.data.message);

      // Remove the deleted expense from the local state
      setExpenses(expenses.filter((expense) => expense._id !== expenseId));
    } catch (error) {
      console.error('Error deleting expense:', error);
      alert('Could not delete expense.');
    }
  };

  // Redirect to login page if the user is not authenticated
  if (!localStorage.getItem('authToken')) {
    navigate('/signin');
  }

  // Function to render the selected sidebar component
  const renderSidebarComponent = () => {
    switch (activeComponent) {
      case 'addExpense':
        return <AddExpense />;
      case 'updateBalance':
        return <UpdateBalance />;
      case 'updateInfo':
        return <UpdateInfo />;
      default:
        return <h3>Welcome!</h3>;
    }
  };

  return (
    <div>
      <NavigationBar />
      <div style={{ display: 'flex' }}>
        <SideBar setActiveComponent={setActiveComponent} /> {/* Sidebar added here */}
        <div style={{ flex: 1, padding: '2rem' }}>
          <h1>Welcome, {userData ? userData.name : 'Loading...'}</h1>
          <h3>Balance: ${balance}</h3>

          

          {/* Logout Button */}
          <div style={{ marginTop: '1rem' }}>
            <button
              onClick={handleLogout}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: 'red',
                color: 'white',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              Logout
            </button>
            <br />
            <button
              onClick={handleDeleteAccount}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: 'darkred',
                color: 'white',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              Delete Account
            </button>
          </div>

          {/* List of Expenses */}
          <h3>Your Expenses:</h3>
          <ul>
            {expenses.length > 0 ? (
              expenses.map((expense) => (
                <li key={expense._id}>
                  <strong>Category:</strong> {expense.category} - <strong>Amount:</strong> ${expense.amount}
                  <br />
                  <strong>Description:</strong> {expense.description}
                  <br />
                  <strong>Date:</strong> {new Date(expense.date).toLocaleDateString()}
                  <br />
                  <button
                    onClick={() => handleDeleteExpense(expense._id)}
                    style={{
                      padding: '0.3rem 0.7rem',
                      backgroundColor: 'red',
                      color: 'white',
                      border: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    Delete
                  </button>
                </li>
              ))
            ) : (
              <p>No expenses found.</p>
            )}
          </ul>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ProfileMenuPage;
