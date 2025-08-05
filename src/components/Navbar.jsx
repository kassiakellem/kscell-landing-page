import React from 'react';
import styles from './Navbar.module.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">Assistência Técnica de Smartphones</div>
      <ul className="navbar-links">
        <li><a href="#services">Serviços</a></li>
        <li><a href="#testimonials">Depoimentos</a></li>
        <li><a href="#contact">Contato</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
