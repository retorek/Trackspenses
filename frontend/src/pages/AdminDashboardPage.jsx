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
    const checkAdminRole = async () => {
      const token = localStorage.getItem('authToken');
      if (!token) {
        alert('Please log in!');
        navigate('/signin'); // Redirect to sign in if no token is found
        return;
      }

      try {
        const userResponse = await axios.get('http://localhost:8080/api/users/me', {
          headers: { Authorization: `Bearer ${token}` },
        });

        const user = userResponse.data.user; // Assuming the response has user details

        if (user.role !== 'admin') {
          alert('You do not have admin privileges.');
          navigate('/profilemenupage'); // Redirect to the profile menu if not an admin
        } else {
          fetchAdminData(token); // Only fetch admin data if user is an admin
        }
      } catch (error) {
        console.error('Error fetching user details:', error);
        alert('Error fetching user details or unauthorized access.');
        navigate('/signin'); // Redirect to sign-in if user fetching fails
      }
    };

    // Fetch admin data if user is an admin
    const fetchAdminData = async (token) => {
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

    checkAdminRole();
  }, [navigate]);

  const handleChangeToAdmin = async (userId) => {
    const token = localStorage.getItem('authToken');
    try {
      const response = await axios.put(
        `http://localhost:8080/api/admin/users/add/${userId}`,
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

  const handleRemoveAdmin = async (userId) => {
    const token = localStorage.getItem('authToken');
    try {
      const response = await axios.put(
        `http://localhost:8080/api/admin/users/remove/${userId}`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (response.data.message === "User role updated") {
        alert('User role updated to user.');
        setUsers((prevUsers) =>
          prevUsers.map((user) =>
            user._id === userId ? { ...user, role: 'user' } : user
          )
        );
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      console.error('Error removing admin role:', error);
      alert('Error on removing admin.');
    }
  };
  

  const handleViewUserDetails = async (userId) => {
    const token = localStorage.getItem('authToken');
    try {
      const response = await axios.get(`http://localhost:8080/api/admin/users/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.data.message === "User found") {
        setSelectedUser(response.data.User);
      }
        alert(response.data.message);
      
      console.log(JSON.stringify(response.data));
    } catch (error) {
      console.error('Error retrieving user details:', error);
      alert('Error on finding the user.');
    }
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
 
  const getFileURL = () => {
    const filePath = "67615bb12f45c9e0da067b72-2024-12-19T175802291Z.png"
    
    const pathSplit = filePath.split('-')
    const userId = pathSplit[0]
    const date = `${pathSplit[1]}-${pathSplit[2]}-${pathSplit[3].split('T')[0]}`
    
    const urlToFile = `http://localhost:8080/uploads/${userId}/${date}/${filePath}`
    return urlToFile;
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
    const imageUrl = `http://localhost:8080/uploads/${userId}/${date}/${filePath}`;
  
    console.log("Opening Image URL:", imageUrl);
    window.open(imageUrl, "_blank"); // Opens the image in a new tab
  };

  return (
    <div>
      <NavigationBar />
      <div className="dashboard-container">
        <h1 className="user-requests-header1">Admin Dashboard</h1>

        <div className="dashboard-section">
          <h3 className="user-requests-header">Users</h3>
          <div className="user-cards">
            {users.map((user) => (
              <div className="user-card" key={user._id}>
                <h4>{user.name}</h4>
                <p>Role: {user.role}</p>
                <div className="user-actions">
                  <button className='button1' onClick={() => handleViewUserDetails(user._id)}>
                    View Details
                  </button>
                  {user.role !== 'admin' && (
                    <button className="button" onClick={() => handleChangeToAdmin(user._id)}>
                      Make Admin
                    </button>
                  )}
                  {user.role !== 'user' && (
                    <button className='buttonV' onClick={() => handleRemoveAdmin(user._id)}>
                      Remove Admin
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
              {selectedUser.expenses && Object.entries(selectedUser.expenses).map((expense) => (
                <li key={expense._id}>
                  {expense.category} - ${expense.amount}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="dashboard-section">
        <h3 className="user-requests-header">User Requests</h3>
        <div className="request-cards">
            {requests.map((request) => (
              <div className="request-card" key={request._id}>
                <h4>{request.title}</h4>
                <p>{request.description}</p>
                <h3>Response:</h3>
                <p>{request.response}</p>
                <textarea
                  placeholder="Respond to request"
                  value={responseMessage}
                  onChange={(e) => setResponseMessage(e.target.value)}
                />
                <button className="button4" onClick={() => handleRespondToRequest(request._id)}>
                  Respond
                </button>
                <button className='button3'
                  onClick={() => openImage(request.file)} // Arrow function ensures proper invocation
                 
                >
                  Open Image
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
