// Grid of the main features on the landing page.
import React from 'react';
import Feature from '../ui/Feature';

export default function FeaturesBlock({ features }) {
  return (
    <section className="features">
      <div className="container">
        <h2>Conquer your budget goals</h2>
        <ul className="features-grid">
          {features.map(({ icon, text, comingSoon }) => (
            <Feature key={text} icon={icon} text={text} comingSoon={comingSoon} />
          ))}
        </ul>
      </div>
    </section>
  );
}
