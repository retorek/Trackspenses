// One user review with its star rating.
import React from 'react';
import { FaRegStar, FaStar } from 'react-icons/fa';

export default function ReviewCard({ review }) {
  return (
    <figure className="review card">
      <div className="review-stars" role="img" aria-label={`${review.rating} out of 5 stars`}>
        {[1, 2, 3, 4, 5].map((star) =>
          star <= review.rating ? <FaStar key={star} /> : <FaRegStar key={star} />
        )}
      </div>
      <blockquote>“{review.text}”</blockquote>
      <figcaption>{review.name}</figcaption>
    </figure>
  );
}
