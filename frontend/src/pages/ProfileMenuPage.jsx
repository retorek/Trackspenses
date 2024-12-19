import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Footer from '../components/layouts/Footer';
import NavigationBar1 from '../components/layouts/NavigationBar1';
import SideBar from '../components/layouts/SideBar';
import ProfileMenuPageS from '../styles/ProfileMenuPageS.css';
import { FaRegUser, FaRegMoneyBillAlt, FaTrashAlt } from 'react-icons/fa';

const ProfileMenuPage = () => {
  const [userData, setUserData] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [balance, setBalance] = useState(0);
  const [activeComponent, setActiveComponent] = useState('addExpense');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem('authToken');
        if (!token) {
          console.error("No token found. User not authenticated.");
          alert("You are not authenticated. Please log in.");
          navigate('/signin');
          return;
        }

        const response = await axios.get("http://localhost:8080/api/users/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUserData(response.data.user);
        setBalance(response.data.user.balance);

        const res = await axios.get("http://localhost:8080/api/expenses", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.data.expenses && res.data.expenses.length > 0) {
          setExpenses(res.data.expenses);
        } else {
          setExpenses([]);
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
        alert('Could not fetch user data');
      }
    };

    fetchUserData();
  }, [navigate]);

  const handleDeleteExpense = async (expenseId) => {
    const token = localStorage.getItem('authToken');
    try {
      const response = await axios.delete(`http://localhost:8080/api/expenses`, {
        headers: { Authorization: `Bearer ${token}` },
        data: { id: expenseId },
      });

      alert(response.data.message);
      setExpenses(expenses.filter((expense) => expense._id !== expenseId));
    } catch (error) {
      console.error('Error deleting expense:', error);
      alert('Could not delete expense.');
    }
  };

  if (!localStorage.getItem('authToken')) {
    navigate('/signin');
  }

  

  return (
    <div className="profile-menu-page">
      <NavigationBar1 />
      <div className="profile-content">
        <SideBar setActiveComponent={setActiveComponent} />
        <div className="profile-details">
          <div className="welcome-header">
            <FaRegUser size={30} color="#4CAF50" />
            <h1>Welcome, {userData ? userData.name : 'Loading...'}</h1>
          </div>

          <div className="balance-info">
            <FaRegMoneyBillAlt size={20} color="#fff" />
            <h3>Balance: ${balance}</h3>
          </div>

          <div className="expenses-list">
            <h3>Your Expenses:</h3>
            <ul>
              {expenses.length > 0 ? (
                expenses.map((expense) => (
                  <li key={expense._id} className="expense-item">
                    <div className="expense-info">
                      <span><strong>Category:</strong> {expense.category}</span>
                      <span><strong>Amount:</strong> ${expense.amount}</span>
                      <span><strong>Description:</strong> {expense.description}</span>
                      <span><strong>Date:</strong> {new Date(expense.date).toLocaleDateString()}</span>
                    </div>
                    <button className="delete-expense" onClick={() => handleDeleteExpense(expense._id)}>
                      <FaTrashAlt size={18} />
                    </button>
                  </li>
                ))
              ) : (
                <p>No expenses found.</p>
              )}
            </ul>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ProfileMenuPage;
