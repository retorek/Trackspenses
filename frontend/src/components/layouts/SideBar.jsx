import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate from react-router-dom
import AddExpense from '../sidebarelements/AddExpense';
import UpdateBalance from '../sidebarelements/UpdateBalance';
import MonthlyReports from '../sidebarelements/MonthlyReports'; // Import MonthlyReports
import Analytics from '../sidebarelements/Analytics'; // Import Analytics
import axios from 'axios';

const SideBar = ({ onDataChanged }) => {
  const [activeComponent, setActiveComponent] = useState('addExpense'); // Default to 'Add Expense'
  const [showSidebar, setShowSidebar] = useState(false); // State to control sidebar visibility
  const [showSettings, setShowSettings] = useState(false); // State to control settings dropdown visibility
  const navigate = useNavigate(); // Hook for navigation

  // Navigate to EditProfile page
  const handleEditProfile = () => {
    navigate('/editprofile'); // Navigates to the EditProfile page
  };

  // Handle Logout
  const handleLogout = () => {
    localStorage.removeItem('authToken'); // Clear token
    localStorage.removeItem('id'); // Clear user ID
    alert('You have been logged out.');
    navigate('/signin'); // Redirect to login page
  };

  // Handle Delete Account
  const handleDeleteAccount = async () => {
    const token = localStorage.getItem('authToken');
    try {
      const response = await axios.delete('/api/users', {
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

  const renderComponent = () => {
    switch (activeComponent) {
      case 'addExpense':
        return <AddExpense onDataChanged={onDataChanged} />;
      case 'updateBalance':
        return <UpdateBalance onDataChanged={onDataChanged} />;
      case 'monthlyReports':
        return <MonthlyReports />; // Render MonthlyReports component
      case 'analytics':
        return <Analytics />; // Render Analytics component
      default:
        return <h3>Welcome!</h3>;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'row', minHeight: '100vh' }}>
      {/* Sidebar */}
      <div
        style={{
          position: 'fixed',
          top: '0',
          bottom: '0',
          left: showSidebar ? '0' : '-250px', // Adjust width of the sidebar to 250px
          width: '250px', // Adjust width for a longer sidebar
          background: '#01490A',
          color: 'white',
          padding: '1rem',
          transition: 'left 0.3s ease',
          boxShadow: '2px 0px 10px rgba(32, 181, 126, 0.2)',
          height: '100vh', // Make sidebar full height of the screen
        }}
      >
        <h3 style={{ textAlign: 'center', marginBottom: '40px' }}>Profile Menu</h3>
        <ul style={{ listStyleType: 'none', padding: '0', marginBottom: '30px' }}>
          <li
            className="custom-button"
            onClick={() => setActiveComponent('addExpense')}
          >
            Add Expense
          </li>
          <li
            className="custom-button"
            onClick={() => setActiveComponent('updateBalance')}
          >
            Update Balance
          </li>
          {/* New menu options */}
          <li
            className="custom-button"
            onClick={() => setActiveComponent('monthlyReports')}
          >
            Monthly Reports
          </li>
          <li
            className="custom-button"
            onClick={() => setActiveComponent('analytics')}
          >
            Analytics & Suggestions
          </li>
        </ul>

        {/* Settings Icon */}
        <div
          style={{
            position: 'absolute',
            bottom: '10px',
            right: '20px',
            backgroundColor: '#01490A',
            color: 'white',
            padding: '20px',
            borderRadius: '50%',
            cursor: 'pointer',
            fontSize: '36px',
          }}
          onClick={() => setShowSettings(!showSettings)}
        >
          <span>⚙️</span>
        </div>

        {/* Settings Dropdown */}
        {showSettings && (
          <div
            style={{
              position: 'absolute',
              bottom: '80px',
              right: '20px',
              padding: '10px',
              boxShadow: '0px 0px 15px rgba(0, 0, 0, 0.2)',
              display: 'flex',
              flexDirection: 'column',
              maxHeight: '220px',
              overflowY: 'auto',
            }}
          >
            <button className="custom-button" onClick={handleEditProfile}>
              Edit Profile
            </button>
            <button className="custom-button" onClick={handleLogout}>
              Log Out
            </button>
            <button className="custom-button" onClick={handleDeleteAccount}>
              Delete Account
            </button>
          </div>
        )}
      </div>

      <div
        style={{
          position: 'fixed',
          top: '50%',
          left: showSidebar ? '250px' : '0', // Adjust position for new sidebar width
          backgroundColor: '#01490A',
          color: 'white',
          padding: '18px',
          borderRadius: '50%',
          cursor: 'pointer',
          transition: 'left 0.3s ease',
          transform: 'translateY(-50%)',
        }}
        onClick={() => setShowSidebar(!showSidebar)}
      >
        <span style={{ fontSize: '24px', fontWeight: 'bold' }}>☰</span>
      </div>

      {/* Main Content Area */}
      <div
        style={{
          flex: 1,
          padding: '2rem',
          marginLeft: showSidebar ? '250px' : '0', // Adjust for new sidebar width
          transition: 'margin-left 0.3s ease',
          paddingBottom: '30px',
        }}
      >
        {renderComponent()}
      </div>
    </div>
  );
};

export default SideBar;
