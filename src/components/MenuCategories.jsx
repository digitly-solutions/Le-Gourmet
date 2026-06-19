import React, { useState, useEffect } from 'react';
import './MenuCategories.css';

const MenuCategories = ({ categories }) => {
  const [activeCategory, setActiveCategory] = useState(categories[0]?.id);

  const handleScroll = () => {
    const sectionElements = categories.map(cat => document.getElementById(cat.id));
    
    let currentActiveId = activeCategory;
    for (const section of sectionElements) {
      if (section) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 200 && rect.bottom >= 200) {
          currentActiveId = section.id;
        }
      }
    }
    
    if (currentActiveId !== activeCategory) {
      setActiveCategory(currentActiveId);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [categories, activeCategory]);

  const scrollToCategory = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 180;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
  
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveCategory(id);
    }
  };

  return (
    <div className="menu-categories-wrapper">
      <div className="menu-categories">
        {categories.map((cat) => (
          <button
            key={cat.id}
            className={`category-pill ${activeCategory === cat.id ? 'active' : ''}`}
            onClick={() => scrollToCategory(cat.id)}
          >
            {cat.title}
          </button>
        ))}
      </div>
    </div>
  );
};

export default MenuCategories;
