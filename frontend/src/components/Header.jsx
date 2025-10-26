import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <nav className="nav-left">
        <ul>
          <li>
            <Link to="/">HOME</Link>
          </li>
          <li>
            <Link to="/menu">MENU</Link>
          </li>

          <li>
            <Link to="/about">ABOUT</Link>
          </li>

          <li>
            <Link to="/contact">CONTACT</Link>
          </li>
        </ul>
      </nav>

      <div className="logo-center">
        <span className="logo-icon">&#9749;</span>
        <h3>Cafe Italia</h3>
      </div>

      <div className="header-right">
        <Link to="/dining" className="book-btn">
          Book Table <span className="arrow">→</span>
        </Link>
      </div>
    </header>
  );
}

export default Header;
