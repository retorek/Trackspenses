import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Footer from '../components/layouts/Footer';
import NavigationBar from '../components/layouts/NavigationBar';
import SideBar from '../components/layouts/SideBar';
import ProfileMenuPageS from '../styles/ProfileMenuPageS.css';
import { FaRegUser, FaRegMoneyBillAlt, FaTrashAlt } from 'react-icons/fa';

const ProfileMenuPage = () => {
  const [userData, setUserData] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [balance, setBalance] = useState(0);
  const [activeComponent, setActiveComponent] = useState('addExpense');
  const [requests, setRequests] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  // Increased after every change, which makes the balance and expenses reload
  const [refreshKey, setRefreshKey] = useState(0);
  const refreshData = () => setRefreshKey((key) => key + 1);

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
        const response = await axios.get("/api/users/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        console.log("User data response:", response.data); // Debug the user data response
        setUserData(response.data.user);
        setBalance(response.data.user.balance);

        // Fetch user expenses
        const res = await axios.get("/api/expenses", {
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
  }, [navigate, refreshKey]);

  const handleDeleteExpense = async (expenseId) => {
    const token = localStorage.getItem('authToken');
    try {
      const response = await axios.delete(`/api/expenses`, {
        headers: { Authorization: `Bearer ${token}` },
        data: { id: expenseId },
      });

      alert(response.data.message);
      refreshData(); // updates both the list and the balance
    } catch (error) {
      console.error('Error deleting expense:', error);
      alert('Could not delete expense.');
    }
  };

  if (!localStorage.getItem('authToken')) {
    navigate('/signin');
  }

  

  useEffect(() => {
    const fetchUserRequests = async () => {
      const token = localStorage.getItem("authToken");

      if (!token) {
        setMessage("User not authenticated.");
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get("/api/users/request", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (response.data.requests && response.data.requests.length > 0) {
          setRequests(response.data.requests);
          setMessage(response.data.message || "Requests retrieved successfully.");
        } else {
          setMessage(response.data.message || "No requests found.");
        }
      } catch (error) {
        console.error("Error fetching requests:", error);
        setMessage("Error on retrieving requests.");
      } finally {
        setLoading(false);
      }
    };

    fetchUserRequests();
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  const openImage = (file) => {
    if (!file) {
      alert("No file to open.");
      return;
    }
  
    const filePath = file;
    const pathSplit = filePath.split('-');
    const userId = pathSplit[0];
    const date = `${pathSplit[1]}-${pathSplit[2]}-${pathSplit[3].split('T')[0]}`;
    const imageUrl = `${process.env.REACT_APP_API_URL || "http://localhost:8081"}/uploads/${userId}/${date}/${filePath}`;
  
    console.log("Opening Image URL:", imageUrl);
    window.open(imageUrl, "_blank"); // Opens the image in a new tab
  };

  

  return (
    <div className="profile-menu-page">
      <NavigationBar />
      <div className="profile-content">
        <SideBar setActiveComponent={setActiveComponent} onDataChanged={refreshData} />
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
      
    <div className="reqs-card1">
      <h1 className="reqs-title">User Requests</h1>
      {message && <p className="reqs-message">{message}</p>}
      {requests.length > 0 ? (
        <ul className="reqs-list">
          {requests.map((request) => (
            <li key={request._id} className="reqs-card">
              <h4 className="reqs-card-title">{request.title}</h4>
              <p className="reqs-card-description">{request.description}</p>
              <p>{request.response && `Response ${request.response}`}</p>
              {request.file && (
                <button
                  className="reqs-file-button"
                  onClick={() => openImage(request.file)}
                >
                  Open File
                </button>
              )}
              <p className="reqs-card-status">
                <b>Status:</b> {request.status}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="reqs-no-requests">No requests available.</p>
      )}
    </div>
      <Footer />
    </div>
  );
};

export default ProfileMenuPage;
