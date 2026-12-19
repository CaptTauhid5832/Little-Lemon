import FoodImage from './FoodImage';

function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div className="container about-inner">
        <div className="about-text">
          <h2 id="about-title">Little Lemon</h2>
          <h3>Chicago</h3>
          <p>
            Little Lemon is owned by two Italian brothers, Mario and Adrian, who moved
            to the United States to pursue their shared dream of owning a restaurant.
          </p>
          <p>
            To craft the menu, Mario relies on family recipes and his experience as a
            chef in Italy. Adrian does all the marketing for the restaurant and led the
            effort to expand the menu beyond classic Italian to incorporate additional
            cuisines from the Mediterranean region.
          </p>
        </div>
        <div className="about-images">
          <FoodImage src="/assets/MarioandAdrianA.jpg" alt="Mario and Adrian in the kitchen" className="about-image about-image-a" />
          <FoodImage src="/assets/MarioandAdrianb.jpg" alt="Mario and Adrian preparing food" className="about-image about-image-b" />
        </div>
      </div>
    </section>
  );
}

export default About;
