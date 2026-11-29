import React, { useState } from "react";
import axios from "axios";
import '../../styles/UpdateBalanceStyle.css'; 
import { FaArrowCircleUp } from 'react-icons/fa'; 

const UpdateBalance = ({ onDataChanged }) => {
  const [balanceUpdate, setBalanceUpdate] = useState("");

  const handleBalanceUpdate = async () => {
    const token = localStorage.getItem('authToken');
    try {
      const response = await axios.put(
        `/api/users/updateBalance`,
        { operation: parseFloat(balanceUpdate) },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert(response.data.message);
      onDataChanged?.(); // reload the balance shown on the profile page
      setBalanceUpdate("");
    } catch (error) {
      console.error('Error updating balance:', error);
      alert('Could not update balance');
    }
  };

  return (
    <div className="update-balance-container">
      <div className="balance-card">
        <h3 className="header">Update Balance</h3>
        <div className="input-container">
          <input
            type="number"
            value={balanceUpdate}
            onChange={(e) => setBalanceUpdate(e.target.value)}
            placeholder="Enter amount (+ or -)"
            className="balance-input"
          />
          <button
            onClick={handleBalanceUpdate}
            className="update-button"
          >
            <FaArrowCircleUp /> Update Balance
          </button>
        </div>
      </div>
    </div>
  );
};

export default UpdateBalance;
