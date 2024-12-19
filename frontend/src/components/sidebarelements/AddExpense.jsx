import React, { useState } from "react";
import axios from "axios";
import '../../styles/AddExpenseStyle.css'; 
import { FaPlusCircle } from 'react-icons/fa';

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
    <div className="add-card">
      <h3 className="header">Add Expense</h3>
      <form onSubmit={handleAddExpense} className="form">
        <div className="inputGroup">
        <select
          name="category"
          value={newExpense.category}
          onChange={handleExpenseChange}
          required
          className="input"
        >
          <option value="" disabled>Select a category</option>
          <option value="Food">Food</option>
          <option value="Transport">Transport</option>
          <option value="Bills">Bills</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Health">Health</option>
          <option value="Groceries">Groceries</option>
          <option value="Clothes">Clothes</option>
          <option value="Utilities">Utilities</option>
          <option value="Savings">Savings</option>
          <option value="Investment">Investment</option>
          <option value="Miscellaneous">Miscellaneous</option>
        </select>
          <input
            type="date"
            name="date"
            value={newExpense.date}
            onChange={handleExpenseChange}
            required
            className="input"
          />
        </div>

        <div className="inputGroup">
          <input
            type="number"
            name="amount"
            value={newExpense.amount}
            onChange={handleExpenseChange}
            placeholder="Amount"
            required
            className="input"
          />
        </div>

        <div className="inputGroup">
          <textarea
            name="description"
            value={newExpense.description}
            onChange={handleExpenseChange}
            placeholder="Description"
            className="textarea"
          ></textarea>
        </div>

        <button type="submit" className="update-button1">  
          <FaPlusCircle style={{ marginRight: '8px', fontSize: '20px' }} />
          Add Expense
        </button>
      </form>
    </div>
  );
};

export default AddExpense;
