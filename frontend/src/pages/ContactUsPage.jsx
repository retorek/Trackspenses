import React, { useState } from "react";
import NavigationBar from "../components/layouts/NavigationBar";
import Footer from "../components/layouts/Footer";
import axios from 'axios';

export default function ContactUsPage() {
  const [formData, setFormData] = useState({
    subject: "",
    message: "",
    file: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleClear = () => {
    setFormData({ subject: "", message: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('authToken');
    try {
      const response = await axios.post(
        `http://localhost:8080/api/users/request`,
        {
          title: formData.subject,
          description: formData.message,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      alert(response.data.message);
      handleClear();
    } catch (error) {
      console.error("Error sending request:", error);
      alert("Could not send your message. Please try again.");
    }
  };
  

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh", // Fill the entire viewport height
      }}
    >
      <NavigationBar />
      <div
        style={{
          flex: 1, // Makes the content fill available space
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "2rem",
          backgroundColor: "#f9f9f9",
        }}
      >
        <h1 style={{ color: "#005900", marginBottom: "2rem" }}>Get in Touch</h1>
        <form
          onSubmit={handleSubmit}
          style={{
            width: "100%",
            maxWidth: "500px",
            backgroundColor: "#d3e9d7",
            padding: "2rem",
            borderRadius: "8px",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
          }}
        >
          <label style={{ display: "block", marginBottom: "0.5rem", color: "#005900" }}>
            Subject
          </label>
          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="Subject"
            required
            style={{
              width: "100%",
              padding: "0.8rem",
              marginBottom: "1rem",
              border: "1px solid #ccc",
              borderRadius: "4px",
            }}
          />
          <label style={{ display: "block", marginBottom: "0.5rem", color: "#005900" }}>
            Message
          </label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Your message"
            required
            style={{
              width: "100%",
              height: "150px",
              padding: "0.8rem",
              marginBottom: "1rem",
              border: "1px solid #ccc",
              borderRadius: "4px",
              resize: "none",
            }}
          />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "1rem",
            }}
          >
            <label
              htmlFor="file"
              style={{
                padding: "0.5rem 1rem",
                backgroundColor: "#d3e9d7",
                color: "#005900",
                border: "1px solid #005900",
                borderRadius: "4px",
                cursor: "pointer",
                marginRight: "1rem",
              }}
            >
              Attach File <span style={{ marginLeft: "0.5rem" }}>📎</span>
            </label>
            <input
              id="file"
              type="file"
              style={{ display: "none" }}
            />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <button
              type="button"
              onClick={handleClear}
              style={{
                padding: "0.5rem 2rem",
                backgroundColor: "#f4f4f4",
                border: "1px solid #005900",
                color: "#005900",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Clear
            </button>
            <button
              type="submit"
              style={{
                padding: "0.5rem 2rem",
                backgroundColor: "#005900",
                color: "#fff",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Send
            </button>
          </div>
        </form>
      </div>
      <Footer />
    </div>
  );
}
