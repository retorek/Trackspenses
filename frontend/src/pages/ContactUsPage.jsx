import React, { useState } from "react";
import NavigationBar from "../components/layouts/NavigationBar";
import Footer from "../components/layouts/Footer";
import axios from 'axios';
import ContactUsStyle from "../styles/ContactUsStyle.css"; 

export default function ContactUsPage() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    file:"",
  });

  const [fileName, setFileName] = useState("");  // State to store file name

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData({ ...formData, file: file });
    if (file) {
      setFileName(file.name);  // Update the file name state
    }
  };

  const handleClear = () => {
    setFormData({ title: "", description: "" });
    setFileName("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const temp = new FormData()
    temp.append("title",formData.title)
    temp.append("description",formData.description)
    temp.append("file",formData.file)
    const token = localStorage.getItem('authToken');
    try {
      const response = await axios.post(
        `http://localhost:8080/api/users/request`,
        temp,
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
    <div className="contact-container">
      <NavigationBar />
      <div className="contact-form-container">
        <h1 className="contact-header">Get in Touch</h1>
        <form onSubmit={handleSubmit} className="contact-form">
          <label className="contact-label">Subject</label>
          <input 
            type="text" 
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Title"
            required
            className="input-field"
          />
          <label className="contact-label">Message</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Your description"
            required
            className="input-textarea"
          />
          <div className="file-input-container">
            <label htmlFor="file" className="file-label">
              Attach File <span className="attachment-icon">📎</span>
            </label>
            <input
              id="file"
              type="file"
              className="file-input"
              onChange={handleFileChange}
            />

            {fileName && <p className="file-name">Selected File: {fileName}</p>}
          </div>
          
          <div className="form-buttons">
            <button
              type="button"
              onClick={handleClear}
              className="clear-btn"
            >
              Clear
            </button>
            <button type="submit" className="submit-btn">
              Send
            </button>
          </div>
        </form>
      </div>
      <Footer />
    </div>
  );
}
