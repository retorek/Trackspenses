// Landing page row with a text on one side and a picture on the other.
import React from 'react';

export default function Block({ title, description, image, imageAlt, reverse = false }) {
  return (
    <section className={`container block ${reverse ? 'block-reverse' : ''}`}>
      <div>
        <h2>{title}</h2>
        <p className="text-muted">{description}</p>
      </div>
      <img src={image} alt={imageAlt} />
    </section>
  );
}
