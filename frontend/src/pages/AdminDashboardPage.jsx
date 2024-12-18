import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import NavigationBar from '../components/layouts/NavigationBar';
import Footer from '../components/layouts/Footer';

const AdminDashboardPage = () => {
  const [users, setUsers] = useState([]);
  const [requests, setRequests] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [responseMessage, setResponseMessage] = useState('');
  const navigate = useNavigate();

  // Fetch all users and requests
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

  // Handle changing the role of a user to admin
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

  // View details of a specific user
  const handleViewUserDetails = (userId) => {
    setSelectedUser(users.find((user) => user._id === userId));
  };

  // Handle responding to a request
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
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h1>Admin Dashboard</h1>

        {/* Users List */}
        <h3>Users</h3>
        <ul>
          {users.map((user) => (
            <li key={user._id}>
              {user.name} - {user.role}
              <button onClick={() => handleViewUserDetails(user._id)}>
                View Details
              </button>
              {user.role !== 'admin' && (
                <button onClick={() => handleChangeToAdmin(user._id)}>
                  Make Admin
                </button>
              )}
            </li>
          ))}
        </ul>

        {/* User Details */}
        {selectedUser && (
          <div>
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

        {/* Requests List */}
        <h3>User Requests</h3>
        <ul>
          {requests.map((request) => (
            <li key={request._id}>
              <strong>{request.title}</strong> - {request.description}
              <textarea
                placeholder="Respond to request"
                value={responseMessage}
                onChange={(e) => setResponseMessage(e.target.value)}
              />
              <button onClick={() => handleRespondToRequest(request._id)}>
                Respond
              </button>
            </li>
          ))}
        </ul>
      </div>
      <Footer />
    </div>
  );
};

export default AdminDashboardPage;
