import { useState } from 'react';

const labels = ['Poor', 'Fair', 'Good', 'Very good', 'Excellent'];

function RatingForm({ onSubmit }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const [thanks, setThanks] = useState(false);

  const isValid = rating > 0 && name.trim() && text.trim().length >= 10;
  const shown = hover || rating;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid) return;
    onSubmit({ name: name.trim(), rating, text: text.trim() });
    setRating(0);
    setName('');
    setText('');
    setThanks(true);
  };

  return (
    <form className="rating-form" onSubmit={handleSubmit}>
      <h3>Rate your visit</h3>

      <fieldset className="star-input" onMouseLeave={() => setHover(0)}>
        <legend>Your rating</legend>
        {[1, 2, 3, 4, 5].map((value) => (
          <label
            key={value}
            className={value <= shown ? 'star filled' : 'star'}
            onMouseEnter={() => setHover(value)}
          >
            <input
              type="radio"
              name="rating"
              value={value}
              checked={rating === value}
              onChange={() => {
                setRating(value);
                setThanks(false);
              }}
            />
            <span aria-hidden="true">★</span>
            <span className="visually-hidden">
              {value} {value === 1 ? 'star' : 'stars'}, {labels[value - 1]}
            </span>
          </label>
        ))}
        <span className="star-label" aria-live="polite">
          {shown ? labels[shown - 1] : 'Select a rating'}
        </span>
      </fieldset>

      <div className="field">
        <label htmlFor="review-name">Your name</label>
        <input
          id="review-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="given-name"
          required
        />
      </div>

      <div className="field">
        <label htmlFor="review-text">Your review</label>
        <textarea
          id="review-text"
          rows="3"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Tell us about your visit (at least 10 characters)"
          required
        />
      </div>

      <button type="submit" className="button" disabled={!isValid}>
        Submit Review
      </button>

      {thanks && (
        <p className="thanks" role="status">
          Thank you for your review!
        </p>
      )}
    </form>
  );
}

export default RatingForm;
