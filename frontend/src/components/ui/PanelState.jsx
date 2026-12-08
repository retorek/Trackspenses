// What a panel shows while loading, when there is nothing yet, or when it failed.
import React from 'react';
import { FiAlertCircle, FiInbox } from 'react-icons/fi';

export function Loading({ label = 'Loading...' }) {
  return (
    <div className="state">
      <span className="spinner" />
      <p>{label}</p>
    </div>
  );
}

export function EmptyState({ icon: Icon = FiInbox, children }) {
  return (
    <div className="state">
      <Icon />
      {children}
    </div>
  );
}

export function ErrorState({ children }) {
  return (
    <div className="state state-error" role="alert">
      <FiAlertCircle />
      <p>{children}</p>
    </div>
  );
}
