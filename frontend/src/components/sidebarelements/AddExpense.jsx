import React, { useState } from "react";
import axios from "axios";

const AddExpense = () => {
  const [newExpense, setNewExpense] = useState({
    category: "",
    amount: "",
    description: "",
    date: "",
  });

  const [expenses, setExpenses] = useState([]);
  const [balance, setBalance] = useState(0);

  const handleExpenseChange = (e) => {
    const { name, value } = e.target;
    setNewExpense((prevExpense) => ({
      ...prevExpense,
      [name]: value,
    }));
  };

  const handleAddExpense = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('authToken');
    try {
      const response = await axios.post(
        `http://localhost:8080/api/expenses`,
        newExpense,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert(response.data.message);
      setNewExpense({ category: "", amount: "", description: "", date: "" });

      // Refresh expenses and balance
      const updatedUser = await axios.get(`http://localhost:8080/api/users/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setBalance(updatedUser.data.user.balance);

      const updatedExpenses = await axios.get("http://localhost:8080/api/expenses", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setExpenses(updatedExpenses.data.expenses);
    } catch (error) {
      console.error('Error adding expense:', error);
      alert('Could not add expense. Please try again.');
    }
  };

  return (
    <div style={{ marginTop: '2rem' }}>
      <h3>Add Expense</h3>
      <form onSubmit={handleAddExpense}>
        <input
          type="text"
          name="category"
          value={newExpense.category}
          onChange={handleExpenseChange}
          placeholder="Category"
          required
          style={{ padding: '0.5rem', marginBottom: '1rem', width: '200px' }}
        />
        <input
          type="date"
          name="date"
          value={newExpense.date}
          onChange={handleExpenseChange}
          required
          style={{ padding: '0.5rem', marginBottom: '1rem', width: '200px' }}
        />
        <br />
        <input
          type="number"
          name="amount"
          value={newExpense.amount}
          onChange={handleExpenseChange}
          placeholder="Amount"
          required
          style={{ padding: '0.5rem', marginBottom: '1rem', width: '200px' }}
        />
        <br />
        <textarea
          name="description"
          value={newExpense.description}
          onChange={handleExpenseChange}
          placeholder="Description"
          style={{ padding: '0.5rem', marginBottom: '1rem', width: '200px', height: '80px' }}
        ></textarea>
        <br />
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
          Add Expense
        </button>
      </form>
    </div>
  );
};

export default AddExpense;
