import React, { useState, useEffect } from "react";

import NavigationBar from "../components/layouts/NavigationBar";

import Block from "../components/layouts/Block";

import FeaturesBlock from "../components/layouts/FeaturesBlock";

import Reviews from "../components/layouts/Reviews";

import Footer from "../components/layouts/Footer";

import image1 from "../assets/image 1.png";

import image2 from "../assets/image 2.png";

import { faFileInvoiceDollar, faChartPie, faChartLine, faRobot } from '@fortawesome/free-solid-svg-icons';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import '../styles/LandingPageStyle.css';

import ChatbotInterface from "../components/layouts/chatbot";

 

export default function LandingPage() {

  const [showChatBot, setShowChatBot] = useState(false);

  const [showChatbotInterface, setShowChatbotInterface] = useState(false);

 

  // Function to show the chatbot when scrolling

  const handleScroll = () => {

    const scrollPosition = window.scrollY;

    setShowChatBot(scrollPosition > 400); // Show chatbot after scrolling 400px

  };

 

  // UseEffect to add scroll event listener

  useEffect(() => {

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);

  }, []);

 

  const lineStyle = {

    backgroundColor: "black",

    height: "3px",

    margin: "2% 8% 2% 8%",

    opacity: 1,

  };

 

  const features = [

    { text: "Expenses Tracking Made Easy", icon: faFileInvoiceDollar },

    { text: "Custom Budget Creation", icon: faChartPie },

    { text: "Insightful Spending Reports", icon: faChartLine },

    { text: "AI-Powered Spending Suggestions", icon: faRobot },

  ];

 

  return (

    <div>

      <NavigationBar />

     

      {/* Animated Block Section 1 */}

      <div className="fadeInSlideUp">

        <Block

          title="Streamline Spending, Boost Savings"

          description="Navigate the financial seas with ease. Master your money and steer toward peace with Trackspenses. Start your journey."

          img={image1}

          leftText={true}

        />

      </div>

     

      <hr style={lineStyle} />

 

      {/* Animated Block Section 2 */}

      <div className="fadeInSlideUp">

        <Block

          title="Manage your finances easily with Trackspenses"

          description="Trackspenses helps you control your personal finances. Use our tool to track expenses, set budgets, and save money. Simplify your financial life with Trackspenses."

          img={image2}

          leftText={false}

        />

      </div>

 

      <hr style={lineStyle} />

 

      <div style={{ fontFamily: "Instrument Serif", margin: "2% 8% 2% 8%" }}>

        <FeaturesBlock features={features} />

      </div>

 

      <hr style={lineStyle} />

 

      <div style={{ fontFamily: "Instrument Serif", margin: "2% 8% 2% 8%" }}>

        <Reviews />

      </div>

 

      <hr style={lineStyle} />

       

      <Footer />

 

      {/* Chatbot Icon */}

      {showChatBot && (

        <div

          onClick={() => setShowChatbotInterface(!showChatbotInterface)} // Toggle interface on click

          className="chatbot-icon"

        >

          <FontAwesomeIcon

            icon={faRobot}

            style={{

              color: "#fff",

              fontSize: "32px",

            }}

          />

        </div>

      )}

 

      {/* Chatbot Interface */}

      {showChatbotInterface && (

        <div className="chatbot-wrapper">

          <ChatbotInterface onClose={() => setShowChatbotInterface(false)} />

        </div>

      )}

    </div>

  );

}