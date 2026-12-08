// Common frame of every page: navigation bar, content, footer.
import React from 'react';
import NavigationBar from './NavigationBar';
import Footer from './Footer';
import '../../styles/Layout.css';

export default function PageLayout({ children }) {
  return (
    <div className="page">
      <NavigationBar />
      <main className="page-content">{children}</main>
      <Footer />
    </div>
  );
}
