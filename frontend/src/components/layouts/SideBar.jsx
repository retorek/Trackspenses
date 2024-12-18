import React, { useState } from 'react';
import AddExpense from '../sidebarelements/AddExpense';
import UpdateBalance from '../sidebarelements/UpdateBalance';
import UpdateInfo from '../sidebarelements/handleUpdateInfo';

const SideBar = () => {
  const [activeComponent, setActiveComponent] = useState('addExpense'); // Default to 'Add Expense'

  const renderComponent = () => {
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
    <div style={{ display: 'flex', flexDirection: 'row' }}>
      {/* Sidebar */}
      <div style={{ width: '200px', background: '#f4f4f4', padding: '1rem' }}>
        <h3>Profile Menu</h3>
        <ul>
          <li onClick={() => setActiveComponent('addExpense')}>Add Expense</li>
          <li onClick={() => setActiveComponent('updateBalance')}>Update Balance</li>
          <li onClick={() => setActiveComponent('updateInfo')}>Update Info</li>
        </ul>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: '2rem' }}>
        {renderComponent()}
      </div>
    </div>
  );
};

export default SideBar;
