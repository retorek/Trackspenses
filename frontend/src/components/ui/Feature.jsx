// One feature tile on the landing page ("comingSoon" marks a feature not built yet).
import React from 'react';

export default function Feature({ icon: Icon, text, comingSoon = false }) {
  return (
    <li className="feature">
      <span className="feature-icon">
        <Icon aria-hidden="true" />
      </span>
      <h3>{text}</h3>
      {comingSoon && <span className="badge badge-warning feature-soon">Coming soon</span>}
    </li>
  );
}
