import { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../images/Logo.svg';

const links = [
  { label: 'Home', to: '/' },
  { label: 'About', href: '/#about' },
  { label: 'Menu', href: '/#specials' },
  { label: 'Reservations', to: '/booking' },
  { label: 'Reviews', href: '/#reviews' },
  { label: 'Login', href: '/#login' },
];

function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="logo-link" onClick={close}>
          <img src={logo} alt="Little Lemon logo" className="logo" />
        </Link>

        <button
          className="menu-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>

        <a href="/#specials" className="cart-link" aria-label="Order online">
          <span aria-hidden="true">🛒</span>
        </a>

        <nav id="main-nav" className={open ? 'nav open' : 'nav'} aria-label="Main navigation">
          <ul>
            {links.map((link) => (
              <li key={link.label}>
                {link.to ? (
                  <Link to={link.to} onClick={close}>{link.label}</Link>
                ) : (
                  <a href={link.href} onClick={close}>{link.label}</a>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
