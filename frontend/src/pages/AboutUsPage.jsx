// About page.
import React from 'react';
import { FiBarChart2, FiLock, FiSmile } from 'react-icons/fi';
import PageLayout from '../components/layouts/PageLayout';
import '../styles/StaticPages.css';

const reasons = [
  {
    icon: FiSmile,
    title: 'Easy to use',
    text: 'Intuitive and user-friendly design for effortless expense tracking.',
  },
  {
    icon: FiBarChart2,
    title: 'Clear insights',
    text: 'Insightful reports to help you make informed decisions.',
  },
  {
    icon: FiLock,
    title: 'Secure',
    text: 'Secure and reliable platform to ensure your data is safe.',
  },
];

export default function AboutUsPage() {
  return (
    <PageLayout>
      <header className="page-header">
        <div className="container">
          <h1>About Us</h1>
          <p>We help you take control of your financial life.</p>
        </div>
      </header>

      <section className="container about-intro">
        <p>
          Welcome to <strong>Trackspenses</strong>! Our platform makes it simple to track
          expenses, categorize spending, and visualize your financial habits, empowering you to
          achieve your financial goals.
        </p>
        <p>
          Our mission is to make personal finance management accessible, intuitive, and
          engaging. Whether you're saving for a big purchase or just want to get a clearer
          picture of where your money goes, <strong>Trackspenses</strong> is here to help.
        </p>
      </section>

      <section className="container">
        <h2>Why choose Trackspenses?</h2>
        <div className="about-grid">
          {reasons.map(({ icon: Icon, title, text }) => (
            <article key={title} className="card about-card">
              <Icon aria-hidden="true" />
              <h3>{title}</h3>
              <p className="text-muted">{text}</p>
            </article>
          ))}
        </div>
      </section>
    </PageLayout>
  );
}
