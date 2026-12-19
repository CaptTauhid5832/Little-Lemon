import { Link } from 'react-router-dom';
import logo from '../images/Logo.svg';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <img src={logo} alt="Little Lemon logo" className="footer-logo" />

        <nav aria-label="Footer navigation">
          <h3>Navigation</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><a href="/#about">About</a></li>
            <li><a href="/#specials">Menu</a></li>
            <li><Link to="/booking">Reservations</Link></li>
            <li><a href="/#reviews">Reviews</a></li>
            <li><a href="/#login">Login</a></li>
          </ul>
        </nav>

        <div>
          <h3>Contact</h3>
          <address>
            <p>123 Lemon Street, Chicago, IL</p>
            <p><a href="tel:+13125550100">(312) 555-0100</a></p>
            <p><a href="mailto:hello@littlelemon.example">hello@littlelemon.example</a></p>
          </address>
        </div>

        <div>
          <h3>Social Media</h3>
          <ul>
            <li><a href="/">Facebook</a></li>
            <li><a href="/">Instagram</a></li>
            <li><a href="/">X (Twitter)</a></li>
          </ul>
        </div>
      </div>
      <p className="copyright">© {new Date().getFullYear()} Little Lemon. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
