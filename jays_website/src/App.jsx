import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Menu from './components/Menu';
import About from './components/About';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import Footer from './components/Footer';
import './index.css';

function App() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);

  // Control body scroll when modals are open
  useEffect(() => {
    if (showCart || showCheckout) {
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
    } else {
      document.body.style.overflow = 'auto';
      document.body.style.position = 'static';
      document.body.style.width = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
      document.body.style.position = 'static';
      document.body.style.width = 'auto';
    };
  }, [showCart, showCheckout]);

  const addToCart = (item) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        return prevCart.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prevCart, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  };

  const updateQuantity = (id, quantity) => {
    if (quantity < 1) {
      removeFromCart(id);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const getSubtotal = () => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const calculateDeliveryFee = (subtotal, area = '') => {
    if (subtotal >= 350) return 0;
    
    if (area) {
      const areaLower = area.toLowerCase();
      
      const m10Areas = [
        'city center', 'maseru east', 'maseru west', 'moshoeshoe 2',
        'station', 'florida', 'maseru mall', 'old europa', 'lower thetsane'
      ];
      
      const m20Areas = [
        'ha-pita santon', 'legele', 'lithabaneng', 'qoaling',
        'tsolo', 'lesia', 'isosane', 'khubetsoana', 'naleli'
      ];
      
      const m30Areas = [
        'thabong', 'ha thetsane', 'matsieng', 'mazenod'
      ];
      
      if (m10Areas.some(zone => areaLower.includes(zone))) {
        return 10;
      } else if (m20Areas.some(zone => areaLower.includes(zone))) {
        return 20;
      } else if (m30Areas.some(zone => areaLower.includes(zone))) {
        return 30;
      }
    }
    
    if (subtotal >= 200) return 10;
    if (subtotal >= 100) return 20;
    return 30;
  };

  const getServiceFee = () => 5.00;

  const getTotal = (area = '') => {
    const subtotal = getSubtotal();
    const deliveryFee = calculateDeliveryFee(subtotal, area);
    const serviceFee = getServiceFee();
    return subtotal + deliveryFee + serviceFee;
  };

  const handleOpenCart = () => {
    setShowCart(true);
  };

  const handleCloseCart = () => {
    setShowCart(false);
  };

  const handleOpenCheckout = () => {
    setShowCart(false);
    setShowCheckout(true);
  };

  const handleCloseCheckout = () => {
    setShowCheckout(false);
  };

  // Function to handle order confirmation and send to WhatsApp
  const handleOrderConfirmation = (orderData) => {
    // Format the order for WhatsApp
    const whatsappMessage = formatOrderForWhatsApp(orderData);
    
    // Restaurant's WhatsApp number (CHANGE THIS TO YOUR ACTUAL NUMBER)
    const restaurantWhatsAppNumber = '+26650123456'; // Lesotho format example
    
    // Create WhatsApp URL
    const whatsappUrl = `https://wa.me/${restaurantWhatsAppNumber.replace('+', '')}?text=${whatsappMessage}`;
    
    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank');
    
    // Clear the cart after successful order
    setCart([]);
    
    // Close checkout
    handleCloseCheckout();
    
    // Show success message
    setTimeout(() => {
      alert(`✅ Order #${orderData.orderNumber} sent to WhatsApp!\n\nWe will contact you shortly to confirm your order.\n\nThank you for choosing FATBURGER!`);
    }, 500);
  };

  // Function to format order details for WhatsApp
  const formatOrderForWhatsApp = (orderData) => {
    const { customer, delivery, items, payment, totals } = orderData;
    
    let message = `🍔 *NEW ORDER - FATBURGER*\n\n`;
    
    // Order header
    message += `📋 *ORDER #${orderData.orderNumber}*\n\n`;
    
    // Customer details
    message += `👤 *CUSTOMER DETAILS*\n`;
    message += `Name: ${customer.name}\n`;
    message += `Phone: ${customer.phone}\n`;
    if (customer.email) message += `Email: ${customer.email}\n`;
    
    // Delivery/Pickup details
    message += `\n📍 *${delivery.type === 'delivery' ? 'DELIVERY' : 'PICKUP'} DETAILS*\n`;
    if (delivery.type === 'delivery') {
      message += `Address: ${delivery.address}\n`;
      message += `Area: ${delivery.area}\n`;
    }
    message += `Time: ${delivery.time}\n`;
    
    // Order items
    message += `\n🛒 *ORDER ITEMS*\n`;
    items.forEach((item, index) => {
      message += `${index + 1}. ${item.name} × ${item.quantity} = M${item.total.toFixed(2)}\n`;
    });
    
    // Order summary
    message += `\n💰 *ORDER SUMMARY*\n`;
    message += `Subtotal: M${totals.subtotal.toFixed(2)}\n`;
    message += `Service Fee: M${totals.serviceFee.toFixed(2)}\n`;
    if (delivery.type === 'delivery') {
      message += `Delivery Fee: ${totals.deliveryFee === 0 ? 'FREE' : `M${totals.deliveryFee.toFixed(2)}`}\n`;
    }
    message += `*TOTAL: M${totals.total.toFixed(2)}*\n`;
    
    // Payment method
    message += `\n💳 *PAYMENT METHOD*\n`;
    message += `${payment.method === 'cash' ? '💵 Cash on Delivery' : 
                payment.method === 'ecocash' ? '📱 EcoCash' : 
                payment.method === 'credit' ? '💳 Credit Card' : '🏦 Bank Transfer'}\n`;
    
    // Special instructions
    if (customer.notes) {
      message += `\n📝 *SPECIAL INSTRUCTIONS*\n`;
      message += `${customer.notes}\n`;
    }
    
    // Timestamp
    message += `\n⏰ *ORDER TIME:* ${new Date().toLocaleString()}\n`;
    
    return encodeURIComponent(message);
  };

  return (
    <div className="App">
      <Header 
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        onCartClick={handleOpenCart}
      />
      
      <main>
        <Hero />
        <Menu addToCart={addToCart} />
        <About />
      </main>
      
      {showCart && (
        <Cart
          cart={cart}
          updateQuantity={updateQuantity}
          removeFromCart={removeFromCart}
          subtotal={getSubtotal()}
          deliveryFee={calculateDeliveryFee(getSubtotal())}
          serviceFee={getServiceFee()}
          total={getTotal()}
          onClose={handleCloseCart}
          onCheckout={handleOpenCheckout}
        />
      )}
      
      {showCheckout && (
        <Checkout
          cart={cart}
          subtotal={getSubtotal()}
          calculateDeliveryFee={calculateDeliveryFee}
          serviceFee={getServiceFee()}
          getTotal={getTotal}
          onClose={handleCloseCheckout}
          onOrderConfirm={handleOrderConfirmation} // WhatsApp sends from checkout
        />
      )}
      
      <Footer />
      
      {/* WhatsApp Floating Button (for quick contact, NOT for ordering directly) */}
      <a 
        href="https://wa.me/+26650123456?text=Hello%20FATBURGER%2C%20I%20have%20a%20question%20about%20your%20menu"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          backgroundColor: '#25D366',
          color: 'white',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '30px',
          boxShadow: '0 4px 20px rgba(37, 211, 102, 0.3)',
          zIndex: 999,
          textDecoration: 'none',
          transition: 'all 0.3s ease'
        }}
      >
        <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.5 3.5C18.6 1.6 16.1 0.5 13.5 0.5C6.6 0.5 1 6.1 1 13C1 15.2 1.7 17.3 3 19L0.5 23.5L5.5 21C7.6 22.2 10.1 22.9 12.7 22.9C19.6 22.9 25.2 17.3 25.2 10.4C25.2 7.8 24.2 5.3 22.3 3.5H20.5ZM13.5 21.4C11.1 21.4 8.8 20.7 6.9 19.4L6.6 19.2L2.7 20.7L4.2 16.9L4 16.6C2.7 14.7 2 12.4 2 10C2 5.6 5.6 2 10 2C12.3 2 14.5 3 16.1 4.6C17.7 6.2 18.7 8.4 18.7 10.7C18.7 16.1 15.1 21.4 13.5 21.4Z" />
        </svg>
      </a>
    </div>
  );
}

export default App;