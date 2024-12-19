import React, { useState } from "react";
import axios from "axios";
import '../../styles/UpdateBalanceStyle.css'; 
import { FaArrowCircleUp } from 'react-icons/fa'; 

const UpdateBalance = () => {
  const [balance, setBalance] = useState(0);
  const [balanceUpdate, setBalanceUpdate] = useState("");

  const handleBalanceUpdate = async () => {
    const token = localStorage.getItem('authToken');
    try {
      const response = await axios.put(
        `http://localhost:8080/api/users/updateBalance`,
        { operation: parseFloat(balanceUpdate) },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert(response.data.message);
      setBalance((prevBalance) => prevBalance + parseFloat(balanceUpdate));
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
        <div className="balance-display">
          <p className="current-balance">Current Balance: <span>{balance}</span></p>
        </div>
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
