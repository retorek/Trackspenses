// Two-column card used by the sign in, sign up and edit profile pages.
import React from 'react';
import PageLayout from './PageLayout';
import '../../styles/Auth.css';

export default function AuthLayout({ title, subtitle, asideTitle, asideText, children }) {
  return (
    <PageLayout>
      <div className="container auth">
        <div className="card auth-card">
          <aside className="auth-aside">
            <h2>{asideTitle}</h2>
            <p>{asideText}</p>
          </aside>
          <div className="auth-body">
            <h1>{title}</h1>
            <p className="text-muted">{subtitle}</p>
            {children}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
