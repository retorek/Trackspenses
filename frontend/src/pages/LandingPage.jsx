import React from "react";
import NavigationBar from "../components/layouts/NavigationBar";
import Block from "../components/layouts/Block";
import FeaturesBlock from "../components/layouts/FeaturesBlock";
import Reviews from "../components/layouts/Reviews";
import Footer from "../components/layouts/Footer"
import image1 from "../assets/image 1.png";
import image2 from "../assets/image 2.png";
import { faFileInvoiceDollar , faChartPie , faChartLine , faRobot} from '@fortawesome/free-solid-svg-icons';



export default function LandingPage() {
  
  const lineStyle = {
    backgroundColor: "black",
    height: "3px",
    margin: "2% 8% 2% 8%",
    opacity: 1,
  }

  const features = [
    {
      text: "Expenses Tracking Made Easy",
      icon: faFileInvoiceDollar
    },
    {
      text: "Custom Budget Creation",
      icon: faChartPie
    },
    {
      text: "Insightful Spending Reports",
      icon: faChartLine
    },
    {
      text: "AI-Powered Spending Suggestions",
      icon: faRobot
    }
  ]
    
  
  return (
    <div>
      <NavigationBar />
      
      <Block
        title="Streamline Spending, Boost Savings"
        description="Navigate the financial seas with ease. Master your money and steer
              toward peace with Trackspenses. Start your journey."
        img={image1}
        leftText={true}
      />
      
      <hr
        style={lineStyle}
      />

      <Block
        title="Manage your finances easily with Trackspenses"
        description="Trackspenses helps you control your personal finances. Use our
              tool to track expenses, set budgets, and save money. Simplify your
              financial life with Trackspenses."
        img={image2}
        leftText={false}
      />

      <hr
        style={lineStyle}
      />

      <div
          style={{
            fontFamily: "Instrument Serif",
            margin: "2% 8% 2% 8%",
          }}
      >
          <FeaturesBlock features={features}/>
      </div>

      <hr
        style={lineStyle}
      />

      <div
          style={{
            fontFamily: "Instrument Serif",
            margin: "2% 8% 2% 8%",
          }}
      >
        <Reviews/>
      </div>

      <hr
        style={lineStyle}
      />
        
      <Footer/>

    </div>
  );
}
