import React, { useEffect, useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import './ItemModal.css';

const ItemModal = ({ item, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (item) {
      // Small delay to allow the DOM to mount before triggering the slide-up animation
      setTimeout(() => setIsVisible(true), 10);
    }
  }, [item]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300); // Wait for the slide-down animation to finish
  };

  if (!item) return null;

  return (
    <div className={`modal-backdrop ${isVisible ? 'visible' : ''}`} onClick={handleClose}>
      <div 
        className={`modal-bottom-sheet ${isVisible ? 'slide-up' : ''}`} 
        onClick={(e) => e.stopPropagation()} // Prevent clicks inside modal from closing it
      >
        <button className="modal-close-btn" onClick={handleClose}>
          <X size={24} />
        </button>
        
        <div className="modal-image-container">
          <img src={item.image} alt={item.name} className="modal-image" />
        </div>
        
        <div className="modal-content">
          <div className="modal-header">
            <h2 className="modal-title">{item.name}</h2>
            <span className="modal-price">{item.price}</span>
          </div>
          
          <div className="modal-ingredients">
            <h3>Ingrédients</h3>
            {item.ingredients ? (
              <ul className="ingredients-list">
                {item.ingredients.map((ingredient, index) => (
                  <li key={index} className="ingredient-item">
                    <CheckCircle2 size={18} className="ingredient-icon" />
                    <span>{ingredient}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p>{item.description}</p>
            )}
          </div>
          
          <button className="modal-action-btn" onClick={handleClose}>
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
};

export default ItemModal;
