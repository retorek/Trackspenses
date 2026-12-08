// Home page.
import React from 'react';
import { Link } from 'react-router-dom';
import { FiActivity, FiArrowRight, FiBarChart2, FiFileText, FiPieChart } from 'react-icons/fi';
import PageLayout from '../components/layouts/PageLayout';
import Block from '../components/layouts/Block';
import FeaturesBlock from '../components/layouts/FeaturesBlock';
import Reviews from '../components/layouts/Reviews';
import Chatbot from '../components/layouts/Chatbot';
import financeDesk from '../assets/finance-desk.png';
import savingsGrowth from '../assets/savings-growth.png';
import { getSession } from '../utils';
import '../styles/Landing.css';

const features = [
  { text: 'Expense tracking made easy', icon: FiFileText },
  { text: 'Custom budget creation', icon: FiPieChart, comingSoon: true }, // future feature
  { text: 'Insightful spending reports', icon: FiBarChart2 },
  { text: 'Advice based on your spending', icon: FiActivity },
];

export default function LandingPage() {
  const { isLoggedIn } = getSession();
  // Main button: dashboard for members, sign up for visitors
  const startLink = isLoggedIn ? '/profilemenupage' : '/signup';
  const startLabel = isLoggedIn ? 'Open my dashboard' : 'Start your journey';

  return (
    <PageLayout>
      <section className="hero">
        <div className="container hero-inner">
          <div>
            <h1>
              Streamline spending, <span>boost savings</span>
            </h1>
            <p>
              Navigate the financial seas with ease. Master your money and steer toward peace
              with Trackspenses.
            </p>
            <div className="hero-actions">
              <Link to={startLink} className="btn btn-accent">
                {startLabel} <FiArrowRight />
              </Link>
              <Link to="/aboutus" className="btn hero-secondary">
                Learn more
              </Link>
            </div>
          </div>
          <img src={financeDesk} alt="Desk with a phone, a laptop and financial documents" />
        </div>
      </section>

      <Block
        title="Manage your finances easily with Trackspenses"
        description="Trackspenses helps you control your personal finances. Use our tool to track expenses, set budgets, and save money. Simplify your financial life with Trackspenses."
        image={savingsGrowth}
        imageAlt="Hands counting coins next to profit icons"
        reverse
      />

      <FeaturesBlock features={features} />
      <Reviews />
      <Chatbot />
    </PageLayout>
  );
}
