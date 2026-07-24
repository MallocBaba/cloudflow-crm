import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container">
        <div className="logo">
          <img
            src="/favicon.png"
            alt="CloudFlow CRM Logo"
            className="logo-img"
          />
          <span>CloudFlow CRM</span>
        </div>

        <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </div>

        <nav className={menuOpen ? "nav active" : "nav"}>
          <ul className="nav-links">
            <li>
              <Link to="/" onClick={() => setMenuOpen(false)}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/product" onClick={() => setMenuOpen(false)}>
                Product
              </Link>
            </li>
            <li>
              <Link to="/pricing" onClick={() => setMenuOpen(false)}>
                Pricing
              </Link>
            </li>
            <li>
              <Link to="/contact" onClick={() => setMenuOpen(false)}>
                Contact
              </Link>
            </li>
          </ul>
        </nav>
        <Link to="/contact" className="btn desktop-btn">
          Get Started
        </Link>
      </div>
    </header>
  );
}

export default Navbar;
