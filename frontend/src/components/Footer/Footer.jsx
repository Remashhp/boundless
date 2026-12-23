import { Link } from "react-router-dom";
import logo from "../../assets/boundlessLogo.png";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__brand">
        <Link to="/" aria-label="Boundless home">
          <img src={logo} alt="Boundless" />
        </Link>
      </div>

      <nav className="site-footer__columns" aria-label="Footer navigation">
        <div className="site-footer__column">
          <h2>HELP</h2>
          <Link to="/contact-us">Contact Us</Link>
        </div>

        <div className="site-footer__column">
          <h2>SKILLS</h2>
          <Link to="/skills/roller-skating">Roller Skating</Link>
          <Link to="/skills/ice-skating">Ice Skating</Link>
          <Link to="/skills/physical-fitness">Physical Fitness</Link>
        </div>

        <div className="site-footer__column">
          <h2>PRIVACY</h2>
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/cookie-preferences">Cookie Preferences</Link>
        </div>
      </nav>
    </footer>
  );
}

export default Footer;
