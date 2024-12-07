import React, { useState } from "react";
import Footer from "../components/layouts/Footer";
import NavigationBar from "../components/layouts/NavigationBar";

export default function LoginPage() {
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Login Successful!");
  };

  const handleSignUp = () => {
    window.location.href = "/signin"; // Redirect to the Sign Up page
  };

  return (
    <div >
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
        {/* Removed Forgot Password */}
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