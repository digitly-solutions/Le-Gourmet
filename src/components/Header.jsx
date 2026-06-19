import React from 'react';
import { ChefHat } from 'lucide-react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        <ChefHat className="logo-icon" size={42} strokeWidth={1.5} />
        <h1 className="logo-text">Le Gourmet</h1>
        <p className="logo-subtitle">
          <span className="line"></span>
          RESTAURANT
          <span className="line"></span>
        </p>
      </div>
    </header>
  );
};

export default Header;
