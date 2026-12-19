import { useState } from 'react';
import FoodImage from './FoodImage';

const categories = ['Lunch', 'Mains', 'Desserts', 'A La Carte'];

const menu = [
  { name: 'Greek Salad', price: '$12.99', category: 'Lunch', image: '/assets/greekSalad.jpg', description: 'Crispy lettuce, peppers, olives and feta cheese.' },
  { name: 'Bruschetta', price: '$7.99', category: 'Lunch', image: '/assets/bruchetta.svg', description: 'Grilled bread smeared with garlic and tomato.' },
  { name: 'Grilled Fish', price: '$20.00', category: 'Mains', image: '/assets/grilled-fish.jpg', description: 'Fresh catch of the day with lemon, herbs and roasted vegetables.' },
  { name: 'Pasta', price: '$18.99', category: 'Mains', image: '/assets/pasta.jpg', description: 'House-made pasta with tomato, basil and parmesan.' },
  { name: 'Lemon Dessert', price: '$5.00', category: 'Desserts', image: '/assets/lemonDessert.jpg', description: "Straight from grandma's recipe book, with authentic ingredients." },
  { name: 'Baklava', price: '$6.50', category: 'Desserts', image: '/assets/baklava.jpg', description: 'Layers of filo pastry, chopped nuts and honey syrup.' },
  { name: 'Hummus', price: '$4.99', category: 'A La Carte', image: '/assets/hummus.jpg', description: 'Creamy chickpea dip with olive oil and warm pita.' },
  { name: 'Marinated Olives', price: '$3.99', category: 'A La Carte', image: '/assets/olives.jpg', description: 'Mixed olives marinated in herbs, garlic and citrus.' },
];

function Menu() {
  const [active, setActive] = useState('Lunch');
  const items = menu.filter((item) => item.category === active);

  return (
    <section id="specials" className="menu" aria-labelledby="menu-title">
      <div className="container">
        <h2 id="menu-title" className="menu-title">Order for delivery!</h2>

        <div className="tabs" role="tablist" aria-label="Menu categories">
          {categories.map((category) => (
            <button
              key={category}
              role="tab"
              id={`tab-${category}`}
              aria-selected={active === category}
              aria-controls="menu-panel"
              className={active === category ? 'tab active' : 'tab'}
              onClick={() => setActive(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <ul id="menu-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="menu-list">
          {items.map((item) => (
            <li key={item.name} className="menu-item">
              <div className="menu-item-text">
                <h3>{item.name}</h3>
                <p className="menu-price">{item.price}</p>
                <p className="menu-description">{item.description}</p>
              </div>
              <FoodImage src={item.image} alt={item.name} className="menu-image" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Menu;
