import React from 'react';
import MenuItem from './MenuItem';
import './MenuSection.css';

const MenuSection = ({ section, onItemClick }) => {
  return (
    <section id={section.id} className="menu-section">
      <div className="section-header">
        <div className="section-line"></div>
        <h2 className="section-title">{section.title}</h2>
        <div className="section-line"></div>
      </div>
      
      <div className="section-items">
        {section.items.map((item) => (
          <MenuItem key={item.id} item={item} onClick={() => onItemClick(item)} />
        ))}
      </div>
    </section>
  );
};

export default MenuSection;
