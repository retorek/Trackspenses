import React from "react";
import NavigationBar from "../components/layouts/NavigationBar";
import Footer from "../components/layouts/Footer";
import AboutUs from "../styles/AboutUs.css";  

export default function AboutUsPage() {
  return (
    <div>
            <NavigationBar />
      
      <div className="container">
        <div className="section">
          <h1 className="header">About Us</h1>
          <p className="paragraph">
            Welcome to <strong>Trackspenses</strong>! We are dedicated to helping
            you take control of your financial life. Our platform makes it simple
            to track expenses, categorize spending, and visualize your financial
            habits, empowering you to achieve your financial goals.
          </p>
          <p className="paragraph">
            Our mission is to make personal finance management accessible,
            intuitive, and engaging. Whether you're saving for a big purchase or
            just want to get a clearer picture of where your money goes,
            <strong> Trackspenses</strong> is here to help.
          </p>
        </div>

        <div className="section">
          <h2 className="header">Why Choose Trackspenses?</h2>
          <ul className="feature-list">
            <li className="feature-item">
              Intuitive and user-friendly design for effortless expense tracking.
            </li>
            <li className="feature-item">
              Insightful reports to help you make informed decisions.
            </li>
            <li className="feature-item">
              Secure and reliable platform to ensure your data is safe.
            </li>
          </ul>
        </div>
      </div>
      <Footer />
    </div>
  );
}
