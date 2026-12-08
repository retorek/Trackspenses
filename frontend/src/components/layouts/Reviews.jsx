// Reviews section of the landing page.
import React from 'react';
import ReviewCard from '../ui/ReviewCard';

// Made-up reviews, for the design only (academic project)
const reviews = [
  {
    name: 'John Doe',
    text: 'This service is amazing! It has saved me so much time and effort.',
    rating: 5,
  },
  {
    name: 'Jane Smith',
    text: 'A fantastic tool for budgeting and tracking expenses. Highly recommend!',
    rating: 4,
  },
  {
    name: 'Sam Wilson',
    text: 'The spending advice is super helpful for managing my finances.',
    rating: 5,
  },
];

export default function Reviews() {
  return (
    <section className="container reviews">
      <h2>What people say</h2>
      <div className="reviews-grid">
        {reviews.map((review) => (
          <ReviewCard key={review.name} review={review} />
        ))}
      </div>
    </section>
  );
}
