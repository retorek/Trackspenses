import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import NavigationBar from '../components/layouts/NavigationBar';
import Footer from '../components/layouts/Footer';
import '../styles/AdminStyle.css'; 

const AdminDashboardPage = () => {
  const [users, setUsers] = useState([]);
  const [requests, setRequests] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [responseMessage, setResponseMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAdminData = async () => {
      const token = localStorage.getItem('authToken');
      try {
        const usersResponse = await axios.get('http://localhost:8080/api/admin/users', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUsers(usersResponse.data.users);

        const requestsResponse = await axios.get('http://localhost:8080/api/admin/requests', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setRequests(requestsResponse.data.requests);
      } catch (error) {
        console.error('Error fetching admin data:', error);
        alert('Could not fetch admin data.');
      }
    };

    fetchAdminData();
  }, []);

  const handleChangeToAdmin = async (userId) => {
    const token = localStorage.getItem('authToken');
    try {
      const response = await axios.put(
        `http://localhost:8080/api/admin/users/${userId}`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      alert(response.data.message);
      setUsers((prevUsers) =>
        prevUsers.map((user) =>
          user._id === userId ? { ...user, role: 'admin' } : user
        )
      );
    } catch (error) {
      console.error('Error changing role to admin:', error);
      alert('Could not change user role.');
    }
  };

  const handleViewUserDetails = (userId) => {
    setSelectedUser(users.find((user) => user._id === userId));
  };

  const handleRespondToRequest = async (requestId) => {
    const token = localStorage.getItem('authToken');
    try {
      const response = await axios.put(
        `http://localhost:8080/api/admin/requests/${requestId}`,
        { adminResponse: responseMessage },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      alert(response.data.message);
      setRequests((prevRequests) =>
        prevRequests.map((request) =>
          request._id === requestId ? { ...request, response: responseMessage } : request
        )
      );
    } catch (error) {
      console.error('Error responding to request:', error);
      alert('Could not respond to request.');
    }
  };

  return (
    <div>
      <NavigationBar />
      <div className="dashboard-container">
        <h1>Admin Dashboard</h1>

        <div className="dashboard-section">
          <h3>Users</h3>
          <div className="user-cards">
            {users.map((user) => (
              <div className="user-card" key={user._id}>
                <h4>{user.name}</h4>
                <p>Role: {user.role}</p>
                <div className="user-actions">
                  <button onClick={() => handleViewUserDetails(user._id)}>
                    View Details
                  </button>
                  {user.role !== 'admin' && (
                    <button onClick={() => handleChangeToAdmin(user._id)}>
                      Make Admin
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {selectedUser && (
          <div className="selected-user">
            <h3>User Details</h3>
            <p>Name: {selectedUser.name}</p>
            <p>Email: {selectedUser.email}</p>
            <p>Balance: ${selectedUser.balance}</p>
            <h4>Expenses:</h4>
            <ul>
              {selectedUser.expenses.map((expense) => (
                <li key={expense._id}>
                  {expense.category} - ${expense.amount}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="dashboard-section">
          <h3>User Requests</h3>
          <div className="request-cards">
            {requests.map((request) => (
              <div className="request-card" key={request._id}>
                <h4>{request.title}</h4>
                <p>{request.description}</p>
                <textarea
                  placeholder="Respond to request"
                  value={responseMessage}
                  onChange={(e) => setResponseMessage(e.target.value)}
                />
                <button onClick={() => handleRespondToRequest(request._id)}>
                  Respond
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default AdminDashboardPage;
