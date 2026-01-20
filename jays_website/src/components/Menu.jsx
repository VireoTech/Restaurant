// src/components/Menu.js
import React, { useState } from 'react';
import { Plus, Sparkles, Check } from 'lucide-react';

// Menu Data with proper structure
const menuData = {
  burgers: [
    {
      id: 1,
      name: 'CHICKEN BURGER',
      description: 'Juicy chicken patty served on freshly toasted roll with crisp lettuce, melted cheese, fresh tomato & Jay\'s signature sauce',
      price: 60,
      category: 'burgers',
      popular: true,
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 2,
      name: 'JAY\'S SPECIAL BEEF',
      description: 'Double beef patties on freshly toasted roll with lettuce, cheese, tomato & Jay\'s delicious sauce',
      price: 65,
      category: 'burgers',
      popular: true,
      image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 3,
      name: 'CLASSIC RIB',
      description: 'Double rib burger served on freshly toasted roll with lettuce, cheese, tomato & Jay\'s delicious sauce',
      price: 70,
      category: 'burgers',
      popular: false,
      image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 4,
      name: 'BACON MASTER',
      description: 'Grilled bacon & double beef burger served on freshly toasted roll with lettuce, cheese, tomato & Jay\'s delicious sauce',
      price: 75,
      category: 'burgers',
      popular: true,
      image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    }
  ],
  kota: [
    {
      id: 5,
      name: 'DOUBLE PPE',
      description: 'Loaded with Russian, Polony, Cheese, Chips, Fresh Veggies, and Jay\'s Special Sauce',
      price: 45,
      category: 'kota',
      popular: false,
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 6,
      name: 'SOCIAL DISTANCE 101',
      description: 'Packed with Beef, Vienna, Cheese, Chips, Veggies, and Jay\'s Special Sauce',
      price: 50,
      category: 'kota',
      popular: true,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 7,
      name: 'SAUCY VACCINE',
      description: 'Beef, Vienna, Russian, Cheese, Chips, Veggies, and Jay\'s Special Sauce',
      price: 60,
      category: 'kota',
      popular: true,
      image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 8,
      name: 'SANITIZER YA MAMPELA',
      description: 'Pork Rib, Russian, Cheese, Chips, Veggies, and Jay\'s Special Sauce',
      price: 65,
      category: 'kota',
      popular: false,
      image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    }
  ],
  wings: [
    {
      id: 9,
      name: '3 PIECE WINGS/DRUMS',
      description: '3 Piece Peri-Peri/BBQ Wings, Drumsticks or Mixture served with Fries and Fresh Salad',
      price: 85,
      category: 'wings',
      popular: true,
      image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 10,
      name: '5 PIECE WINGS/DRUMS',
      description: '5 Piece Peri-Peri/BBQ Wings, Drumsticks or Mixture served with Fries and Fresh Salad',
      price: 120,
      category: 'wings',
      popular: false,
      image: 'https://images.unsplash.com/photo-1608039829573-6c8d2c73b8b0?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 11,
      name: '6 PIECE WINGS/DRUMS',
      description: '6 Piece Peri-Peri/BBQ Wings, Drumsticks or Mixture served with Fries and Fresh Salad',
      price: 130,
      category: 'wings',
      popular: true,
      image: 'https://images.unsplash.com/photo-1599921841143-7225c759a01f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    }
  ],
  combos: [
    {
      id: 12,
      name: 'MEAL FOR 1',
      description: 'Perfect solo meal: 1 Burger, 2 Wings/Drums & Crispy Fries',
      price: 140,
      category: 'combos',
      popular: true,
      image: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 13,
      name: 'MEAL FOR 2',
      description: 'Share the love: 2 Burgers, 4 Wings/Drums & Crispy Fries',
      price: 250,
      category: 'combos',
      popular: true,
      image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 14,
      name: 'CHEESY WING MEAL',
      description: 'Special deal: Kota + Hot Wing + Refreshing Can of Coke',
      price: 84.95,
      category: 'combos',
      popular: true,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    }
  ],
  kids: [
    {
      id: 15,
      name: 'KIDDIES CHICKEN POPS',
      description: 'Fun meal for kids: Chicken Pops, Drumstick, Fries',
      price: 45,
      category: 'kids',
      popular: true,
      image: 'https://images.unsplash.com/photo-1562967916-eb82221dfb92?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 16,
      name: 'KIDS CHICKEN BURGER MEAL',
      description: 'Kids favorite: Chicken Burger, Juice, Fries',
      price: 65,
      category: 'kids',
      popular: true,
      image: 'https://images.unsplash.com/photo-1551782450-17144efb9c50?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    }
  ]
};

const Menu = ({ addToCart }) => {
  const [activeCategory, setActiveCategory] = useState('burgers');
  const [popularItems] = useState([
    menuData.burgers[0], 
    menuData.burgers[1], 
    menuData.kota[1], 
    menuData.combos[0]
  ]);

  const categories = [
    { id: 'burgers', name: 'Burgers', icon: '🍔', count: menuData.burgers?.length || 0 },
    { id: 'kota', name: 'Kota', icon: '🥪', count: menuData.kota?.length || 0 },
    { id: 'wings', name: 'Wings', icon: '🍗', count: menuData.wings?.length || 0 },
    { id: 'combos', name: 'Combos', icon: '🍱', count: menuData.combos?.length || 0 },
    { id: 'kids', name: 'Kids', icon: '👶', count: menuData.kids?.length || 0 }
  ];

  const MenuCard = ({ item }) => (
    <div className={`menu-card ${item.popular ? 'popular' : ''}`}>
      {item.popular && (
        <div className="popular-badge">
          <Sparkles size={14} />
          <span>Popular</span>
        </div>
      )}
      
      <div className="card-image">
        <img src={item.image} alt={item.name} onError={(e) => {
          e.target.src = 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80';
        }} />
        <div className="image-overlay"></div>
        <div className="price-overlay">
          <span className="price-tag">M{item.price.toFixed(2)}</span>
        </div>
      </div>
      
      <div className="card-content">
        <div className="card-header">
          <h3 className="item-name">{item.name}</h3>
        </div>
        
        <p className="item-description">{item.description}</p>
        
        <div className="card-footer">
          <button 
            className="add-to-cart-btn"
            onClick={() => addToCart(item)}
          >
            <Plus size={20} />
            <span>Add to Order</span>
            <span className="btn-price">M{item.price.toFixed(2)}</span>
          </button>
        </div>
      </div>
    </div>
  );

  const renderItems = () => {
    const items = menuData[activeCategory] || [];
    
    if (items.length === 0) {
      return (
        <div className="no-items">
          <p>No items available in this category.</p>
        </div>
      );
    }

    return (
      <div className="category-section">
        <h3 className="category-title">
          {categories.find(c => c.id === activeCategory)?.name}
          <span className="item-count"> ({items.length} items)</span>
        </h3>
        <div className="menu-grid">
          {items.map(item => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    );
  };

  return (
    <section className="menu-section" id="menu">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Our Menu</span>
          <h2 className="section-title">Delicious Food Selection</h2>
          <p className="section-description">
            Fresh ingredients, bold flavors, and meals made just for you
          </p>
        </div>

        {/* Popular Items */}
        <div className="popular-section">
          <div className="section-label">
            <Sparkles size={20} />
            <h3>Customer Favorites</h3>
          </div>
          <div className="popular-grid">
            {popularItems.slice(0, 4).map(item => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        </div>

        {/* Category Navigation */}
        <div className="category-nav">
          {categories.map(category => (
            <button
              key={category.id}
              className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(category.id)}
            >
              <span className="btn-icon">{category.icon}</span>
              <span className="btn-text">{category.name}</span>
              <span className="item-count">{category.count} items</span>
            </button>
          ))}
        </div>

        {/* Menu Items */}
        {renderItems()}

        {/* Special Offers */}
        <div className="special-offers">
          <div className="offer-card premium">
            <div className="offer-content">
              <div className="offer-badge">SPECIAL DEAL</div>
              <h3>CHEESY WING MEAL</h3>
              <p>Kota + Hot Wing + Can of Coke</p>
              <div className="offer-price">
                <span className="original-price">M100.00</span>
                <span className="current-price">M84.95</span>
                <span className="discount">Save 15%</span>
              </div>
              <button 
                className="offer-btn"
                onClick={() => addToCart(menuData.combos.find(item => item.id === 14))}
              >
                <span>Grab This Deal</span>
                <Check size={20} />
              </button>
            </div>
            <div className="offer-image">
              <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Cheesy Wing Meal" />
            </div>
          </div>

          <div className="offer-cards-grid">
            <div className="offer-card small">
              <div className="offer-icon">🍟</div>
              <h4>Add Fries</h4>
              <p>Add crispy fries to any order</p>
              <span className="price">M20.00</span>
            </div>
            
            <div className="offer-card small">
              <div className="offer-icon">🚚</div>
              <h4>Free Delivery</h4>
              <p>On orders over M200</p>
              <span className="tag">Order Now</span>
            </div>
            
            <div className="offer-card small">
              <div className="offer-icon">🎉</div>
              <h4>Fresh Daily</h4>
              <p>All ingredients fresh daily</p>
              <span className="tag">Quality Guaranteed</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Menu;