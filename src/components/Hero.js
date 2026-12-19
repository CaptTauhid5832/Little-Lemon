import { Link } from 'react-router-dom';
import FoodImage from './FoodImage';

function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container">
        <h1 id="hero-title">Little Lemon</h1>
        <h2>Chicago</h2>
        <div className="hero-row">
          <p>
            We are a family owned Mediterranean restaurant, focused on traditional
            recipes served with a modern twist.
          </p>
          <FoodImage
            src="/assets/restaurantfood.jpg"
            alt="Chef's selection of Mediterranean dishes"
            className="hero-image"
          />
        </div>
        <Link to="/booking" className="button hero-button">
          Reserve a table
        </Link>
      </div>
    </section>
  );
}

export default Hero;
