import React, { useState } from "react";
import Footer from "../components/layouts/Footer";
import NavigationBar from "../components/layouts/NavigationBar";
import axios from 'axios';
import {jwtDecode} from "jwt-decode"; // Correct import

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
      <h1 style={{ textAlign: "center", padding: "1rem" }}>Login Page</h1>
      <h2 style={{ textAlign: "center", padding: "1rem" }}>Welcome Back!</h2>
      <form onSubmit={handleSubmit} style={{ maxWidth: "400px", margin: "0 auto", padding: "1rem" }}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "0.5rem", marginBottom: "1rem" }}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "0.5rem", marginBottom: "1rem" }}
        />
        <button type="submit" style={{ padding: "0.5rem 2rem", backgroundColor: "green", color: "white", border: "none" }}>
          Connect
        </button>
        <div style={{ marginTop: "1rem" }}>
          <button
            type="button"
            onClick={handleSignUp}
            style={{
              padding: "0.5rem 2rem",
              backgroundColor: "blue",
              color: "white",
              border: "none",
              cursor: "pointer",
            }}
          >
            Sign Up
          </button>
        </div>
      </form>
      <Footer />
    </div>
  );
}
