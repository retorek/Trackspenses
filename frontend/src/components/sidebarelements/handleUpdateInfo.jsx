import React, { useState } from "react";
import axios from "axios";

const UpdateInfo = () => {
  const [updateInfo, setUpdateInfo] = useState({
    name: '',
    oldPassword: '',
    newPassword: '',
  });

  const [userData, setUserData] = useState(null); // State for user data

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUpdateInfo({ ...updateInfo, [name]: value });
  };

  const handleUpdateInfo = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('authToken');
    try {
      const response = await axios.put(
        'http://localhost:8080/api/users/me',
        updateInfo,
        { headers: { Authorization: `Bearer ${token}` } }
      );
  
      alert(response.data.message);
      setUserData(response.data.user); // Update UI with new user data
      setUpdateInfo({ name: '', oldPassword: '', newPassword: '' });
    } catch (error) {
      console.error('Error updating user information:', error);
  
      if (error.response && error.response.status === 400) {
        alert('Old password is incorrect.');
      } else {
        alert(error.response?.data?.message || 'Could not update user information.');
      }
    }
  };

  return (
    <div style={{ marginTop: '2rem' }}>
      <h3>Update Your Information</h3>
      <form onSubmit={handleUpdateInfo} style={{ display: 'inline-block', textAlign: 'left' }}>
        <label>Name:</label>
        <input
          type="text"
          name="name"
          value={updateInfo.name}
          onChange={handleChange}
          placeholder="Update Name"
          style={{ marginBottom: '1rem', width: '100%', padding: '0.5rem' }}
        />

        <label>Old Password:</label>
        <input
          type="password"
          name="oldPassword"
          value={updateInfo.oldPassword}
          onChange={handleChange}
          placeholder="Old Password"
          style={{ marginBottom: '1rem', width: '100%', padding: '0.5rem' }}
        />

        <label>New Password:</label>
        <input
          type="password"
          name="newPassword"
          value={updateInfo.newPassword}
          onChange={handleChange}
          placeholder="New Password"
          style={{ marginBottom: '1rem', width: '100%', padding: '0.5rem' }}
        />

        <button
          type="submit"
          style={{
            padding: '0.5rem 1rem',
            backgroundColor: 'blue',
            color: 'white',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          Update Information
        </button>
      </form>
    </div>
  );
};

export default UpdateInfo;
