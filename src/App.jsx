import React, { useState } from 'react';
import { Phone } from 'lucide-react';
import Header from './components/Header';
import MenuCategories from './components/MenuCategories';
import MenuSection from './components/MenuSection';
import ItemModal from './components/ItemModal';
import { menuData } from './data/menuData';
import './App.css';

const App = () => {
  const [selectedItem, setSelectedItem] = useState(null);

  const categories = menuData.map(cat => ({
    id: cat.id,
    title: cat.title
  }));

  return (
    <div className="app-container">
      <div className="layout-wrapper">
        <Header />
        
        <div className="menu-title-container">
          <h2 className="menu-title">Notre Menu</h2>
        </div>
        
        <MenuCategories categories={categories} />
        
        <main className="main-content">
          <div className="menu-sections">
            {menuData.map((section) => (
              <MenuSection 
                key={section.id} 
                section={section} 
                onItemClick={setSelectedItem}
              />
            ))}
          </div>
        </main>
        
        <div className="floating-action-container">
          <a href="tel:+212643791154" className="call-action-btn" aria-label="Commander par téléphone">
            <Phone size={24} />
          </a>
        </div>
      </div>
      
      {selectedItem && (
        <ItemModal item={selectedItem} onClose={() => setSelectedItem(null)} />
      )}
    </div>
  );
};

export default App;
