import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Footer from '../components/layouts/Footer';
import NavigationBar from '../components/layouts/NavigationBar';

const ProfileMenuPage = () => {
  const [userData, setUserData] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [balance, setBalance] = useState(0);
  const [balanceUpdate, setBalanceUpdate] = useState(""); // Input for updating balance
  const [newExpense, setNewExpense] = useState({
    category: "",
    amount: "",
    description: "",
    date:"",
  }); // Form state for adding expenses
  const navigate = useNavigate();

  // Fetch user data (balance and expenses)
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem('authToken'); // Auth token
        const userId = localStorage.getItem('id'); // User ID from localStorage
        console.log(userId);

        // Fetch user balance and data
        const response = await axios.get(`http://localhost:8080/api/users/${userId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setUserData(response.data.User);
        setBalance(response.data.User.balance);

        // Fetch user expenses
        const res = await axios.get("http://localhost:8080/api/users/expenses", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setExpenses(res.data.expenses); // Assuming backend sends expenses array
      } catch (error) {
        console.error('Error fetching user data:', error);
        alert('Could not fetch user data');
      }
    };

    fetchUserData();
  }, []);

  // Update balance function
  const handleBalanceUpdate = async () => {
    const token = localStorage.getItem('authToken');
    try {
      // Send the operation to the backend
      const response = await axios.put(
        `http://localhost:8080/api/users/updateBalance`,
        { operation: parseFloat(balanceUpdate) }, // Operation: number to add/subtract
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Update the balance on the frontend after a successful response
      alert(response.data.message);
      setBalance((prevBalance) => prevBalance + parseFloat(balanceUpdate));
      setBalanceUpdate(""); // Clear the input field
    } catch (error) {
      console.error('Error updating balance:', error);
      alert('Could not update balance');
    }
  };

  // Handle form change for adding an expense
  const handleExpenseChange = (e) => {
    const { name, value } = e.target;
    setNewExpense({ ...newExpense, [name]: value });
  };

  // Add expense function
  const handleAddExpense = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('authToken');
    try {
      console.log(token)
      const response = await axios.post(
        `http://localhost:8080/api/expenses`,
        newExpense, // Send the new expense data
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Alert success and refresh balance and expenses
      alert(response.data.message);
      setNewExpense({ category: "", amount: "", description: "",date:"" }); // Clear the form

      // Fetch updated balance and expenses
      const updatedUser = await axios.get(`http://localhost:8080/api/users/${localStorage.getItem('id')}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setBalance(updatedUser.data.User.balance);

      const updatedExpenses = await axios.get("http://localhost:8080/api/expenses", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setExpenses(updatedExpenses.data.expenses);
    } catch (error) {
      console.error('Error adding expense:', error);
      alert('Could not add expense. Please try again.');
    }
  };

  // Redirect to login page if the user is not authenticated
  if (!localStorage.getItem('authToken')) {
    navigate('/signin');
  }

  return (
    <div>
      <NavigationBar />
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h1>Welcome, {userData ? userData.name : 'Loading...'}</h1>
        <h3>Balance: ${balance}</h3>

        {/* Update Balance Section */}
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

        {/* Add Expense Section */}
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
              placeholder=""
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

        <h3>Your Expenses:</h3>
        <ul>
          {expenses.length > 0 ? (
            expenses.map((expense) => (
              <li key={expense._id}>
                <strong>Category:</strong> {expense.category} - <strong>Amount:</strong> ${expense.amount}
                <br />
                <strong>Description:</strong> {expense.description}
                <br />
                <strong>Date:</strong> {new Date(expense.date).toLocaleDateString()}
              </li>
            ))
          ) : (
            <p>No expenses found.</p>
          )}
        </ul>
      </div>
      <Footer />
    </div>
  );
};

export default ProfileMenuPage;
