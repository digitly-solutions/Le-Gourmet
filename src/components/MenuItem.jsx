import React from 'react';
import './MenuItem.css';

const MenuItem = ({ item }) => {
  return (
    <div className="menu-item">
      <div className="item-image-container">
        <img src={item.image} alt={item.name} className="item-thumbnail" />
      </div>
      
      <div className="item-details">
        <div className="item-header">
          <h3 className="item-name">{item.name}</h3>
          <span className="item-price">{item.price}</span>
        </div>
        <p className="item-description">{item.description}</p>
      </div>
    </div>
  );
};

export default MenuItem;
