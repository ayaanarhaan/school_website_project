import React, { useState } from "react";
import '../App.css';
import { Link } from 'react-router-dom';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="school-logo-name">
        <h1>ABC School</h1>
      </div>
      <nav aria-label="Main navigation">
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>
        <ul className={menuOpen ? "nav-links open" : "nav-links"}>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About us</Link></li>
          <li><Link to="/admission">Admission</Link></li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;