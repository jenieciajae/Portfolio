import { useState } from "react";
import "../styles/Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <a href="/" className="logo">
        JW
      </a>

      <button
        className={`menu-toggle ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        ☰
      </button>

      <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
        <li>
  <a href="/" onClick={() => setMenuOpen(false)}>
    Work
  </a>
</li>

        <li>
          <a href="/about" onClick={() => setMenuOpen(false)}>
            About
          </a>
        </li>

        <li>
          <a href="/resume" onClick={() => setMenuOpen(false)}>
            Resume
          </a>
        </li>

      </ul>
    </nav>
  );
}

export default Navbar;