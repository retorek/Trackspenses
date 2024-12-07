import React from "react";
import NavigationBar from "../components/layouts/NavigationBar";
import Footer from "../components/layouts/Footer";

export default function AboutUsPage() {
  const containerStyle = {
    textAlign: "center",
    padding: "50px",
    fontFamily: "Inter",
    color: "#01490A",
  };

  const headerStyle = {
    fontSize: "36px",
    fontWeight: "bold",
    marginBottom: "20px",
  };

  const paragraphStyle = {
    fontSize: "18px",
    lineHeight: "1.6",
    maxWidth: "800px",
    margin: "0 auto 20px auto",
  };

  const sectionStyle = {
    marginTop: "40px",
  };

  const footerStyle = {
    backgroundColor: "#01490A",
    color: "white",
    padding: "20px 0",
    textAlign: "center",
    fontSize: "16px",
    marginTop: "50px",
  };

  return (
    <div>
      
      <NavigationBar />

      
      <div style={containerStyle}>
        <h1 style={headerStyle}>About Us</h1>
        <p style={paragraphStyle}>
          Welcome to <strong>Trackspenses</strong>! We are dedicated to helping
          you take control of your financial life. Our platform makes it simple
          to track expenses, categorize spending, and visualize your financial
          habits, empowering you to achieve your financial goals.
        </p>
        <p style={paragraphStyle}>
          Our mission is to make personal finance management accessible,
          intuitive, and engaging. Whether you're saving for a big purchase or
          just want to get a clearer picture of where your money goes,{" "}
          <strong>Trackspenses</strong> is here to help.
        </p>

        
        <div style={sectionStyle}>
          <h2 style={headerStyle}>Why Choose Trackspenses?</h2>
          <p style={paragraphStyle}>
            - Intuitive and user-friendly design for effortless expense tracking.
          </p>
          <p style={paragraphStyle}>
            - Insightful reports to help you make informed decisions.
          </p>
          <p style={paragraphStyle}>
            - Secure and reliable platform to ensure your data is safe.
          </p>
        </div>

        
      </div>
      <Footer/>
    </div>
  );
}