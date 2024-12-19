import React, { useState } from "react";
import Footer from "../components/layouts/Footer";
import NavigationBar from "../components/layouts/NavigationBar";
import axios from 'axios';
import {jwtDecode} from "jwt-decode"; // Correct import
import LoginPageStyle from '../styles/LoginPageStyle.css'; 

export default function SignInPage() {
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:8080/api/login', {
        email: formData.email,
        password: formData.password,
      });

      // Save the JWT token to localStorage or sessionStorage
      const token = response.data.token; // assuming token is sent in response
      localStorage.setItem("authToken", token);
      console.log(localStorage.getItem("authToken"))
      localStorage.setItem("id",response.data.user.id)
      console.log(localStorage.getItem("id"))
       // Store the token in localStorage

      // Decode the token to get user info
      const decodedToken = jwtDecode(token);
      console.log(decodedToken); // This will log the decoded token (user data)

      alert(response.data.message); // Handle success response
      // Optionally, redirect the user to the profile page
      window.location.href = "/ProfileMenuPage"; // Redirect to profile page after login
    } catch (error) {
      alert('Login failed!');
    }
  };

  const handleSignUp = () => {
    window.location.href = "/signup"; // Redirect to the Sign Up page
  };

  return (
    <div>
      <NavigationBar />
      <div className="login-card">
  <h1 className="login-header">Login</h1>
  <h2 className="login-subheader">Welcome Back!</h2>
  <form onSubmit={handleSubmit} className="login-form">
    <input
      type="email"
      name="email"
      placeholder="Enter your email"
      value={formData.email}
      onChange={handleChange}
      required
      className="input-field"
    />
    <input
      type="password"
      name="password"
      placeholder="Enter your password"
      value={formData.password}
      onChange={handleChange}
      required
      className="input-field"
    />
    <button type="submit" className="btn-submitL">Connect</button>
  </form>

  <div className="signup-link">
    <button
      type="button"
      onClick={handleSignUp}
      className="btn-signup"
    >
      Create an Account
    </button>
  </div>
</div>

      <Footer />
    </div>
  );
}
