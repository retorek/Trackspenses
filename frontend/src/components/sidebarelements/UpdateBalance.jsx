import React, { useState } from "react";
import axios from "axios";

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
    <div style={{ marginTop: '1rem' }}>
      <h3>Update Balance</h3>
      <input
        type="number"
        value={balanceUpdate}
        onChange={(e) => setBalanceUpdate(e.target.value)}
        placeholder="Enter amount (+ or -)"
        style={{ padding: '0.5rem', marginRight: '1rem' }}
      />
      <button
        onClick={handleBalanceUpdate}
        style={{
          padding: '0.5rem 1rem',
          backgroundColor: 'green',
          color: 'white',
          border: 'none',
          cursor: 'pointer',
        }}
      >
        Update Balance
      </button>
    </div>
  );
};

export default UpdateBalance;
