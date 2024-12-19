import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; 
import Footer from "../components/layouts/Footer";
import NavigationBar from "../components/layouts/NavigationBar";
import {jwtDecode} from "jwt-decode"; // Correct import
import axios from "axios";
import SignUpStyle from '../styles/SignUpStyle.css';

export default function SignUpPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const url = "http://localhost:8080/api/signup"
  const navigate = useNavigate(); 

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  
    // Regular expression to validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
    // Email format validation
    if (!emailRegex.test(formData.email)) {
      alert("Please enter a valid email address!");
      return;
    }
  
    // Password confirmation
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
  
    // Post data using Axios
    axios
      .post(url, {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      })
      .then((response) => {
        console.log(response.data);
        alert(response.data.msg); // Message from server response
        navigate("/SignIn");
      })
      .catch((error) => {
        if (error.response && error.response.data && error.response.data.msg) {
          alert(error.response.data.msg); // Message from backend
        } else if (error.response) {
          alert(`Server error: ${error.response.status}`);
        } else {
          alert("There was an error! Please try again.");
        }
        console.error("Error details:", error);
      });
  };
  

  const handleBackToLogin = () => {
    navigate("/signin");
  };

  return (
    <div>
      <NavigationBar />
      <div className="signup-card">
  <h1 className="header">Sign Up</h1>
  <h2 className="subheader">Happy to Get you on Board!</h2>
  <form onSubmit={handleSubmit}>
    <input
      type="text"
      name="name"
      placeholder="Name"
      value={formData.name}
      onChange={handleChange}
      required
      className="input-field"
    />
    <input
      type="email"
      name="email"
      placeholder="Email"
      value={formData.email}
      onChange={handleChange}
      required
      className="input-field"
    />
    <input
      type="password"
      name="password"
      placeholder="Password"
      value={formData.password}
      onChange={handleChange}
      required
      className="input-field"
    />
    <input
      type="password"
      name="confirmPassword"
      placeholder="Confirm Password"
      value={formData.confirmPassword}
      onChange={handleChange}
      required
      className="input-field"
    />
    <button type="submit" className="btn-submitS">
      Sign Up
    </button>
  </form>

  <div className="signup-link">
    <button
      type="button"
      onClick={handleBackToLogin}
      className="btn-signup"
    >
      Back to Login
    </button>
  </div>
</div>

      <Footer />
    </div>
  );
}
