import { useState } from 'react';
import RatingForm from './RatingForm';

const sampleReviews = [
  { id: 1, name: 'Maria', rating: 5, text: 'The Greek salad tastes just like home. Friendly staff and cozy atmosphere.' },
  { id: 2, name: 'Daniel', rating: 4, text: 'Great Mediterranean food in the heart of Chicago. The bruschetta is a must.' },
  { id: 3, name: 'Aisha', rating: 5, text: 'Booking a table online was quick and easy. We will definitely be back!' },
  { id: 4, name: 'Tom', rating: 5, text: 'The lemon dessert alone is worth the visit. Highly recommended.' },
];

const STORAGE_KEY = 'littleLemonReviews';

function loadSavedReviews() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function Stars({ rating }) {
  return (
    <p className="stars" aria-label={`Rated ${rating} out of 5`}>
      <span aria-hidden="true">
        {'★'.repeat(rating)}
        {'☆'.repeat(5 - rating)}
      </span>
    </p>
  );
}

function Testimonials() {
  const [savedReviews, setSavedReviews] = useState(loadSavedReviews);
  const reviews = [...savedReviews, ...sampleReviews];

  const average = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

  const addReview = (review) => {
    const updated = [{ id: Date.now(), ...review }, ...savedReviews];
    setSavedReviews(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Storage unavailable (e.g. private mode): the review still shows until reload.
    }
  };

  return (
    <section id="reviews" className="testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <h2 id="testimonials-title">Testimonials</h2>
        <p className="average-rating">
          <span className="average-number">{average.toFixed(1)}</span> out of 5 ·{' '}
          {reviews.length} reviews
        </p>

        <div className="review-grid">
          {reviews.map((review) => (
            <article key={review.id} className="review">
              <Stars rating={review.rating} />
              <h3>{review.name}</h3>
              <p>"{review.text}"</p>
            </article>
          ))}
        </div>

        <RatingForm onSubmit={addReview} />
      </div>
    </section>
  );
}

export default Testimonials;
