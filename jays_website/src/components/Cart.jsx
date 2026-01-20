// src/components/Cart.js
import { ShoppingBag, X, Tag, Minus, Plus, Trash2, Clock, Truck } from 'lucide-react';

const Cart = ({ cart, updateQuantity, removeFromCart, total, onClose, onCheckout }) => {
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const serviceFee = 5.00;
  const deliveryFee = subtotal >= 200 ? 0 : 20; // Free delivery over M200
  const finalTotal = subtotal + serviceFee + deliveryFee;

  const handleContentClick = (e) => {
    e.stopPropagation();
  };

  if (!cart || !onClose) {
    return null; // Prevent rendering if essential props are missing
  }

  return (
    <div className="cart-modal">
      <div className="cart-overlay" onClick={onClose}></div>
      <div className="cart-container" onClick={handleContentClick}>
        <div className="cart-header">
          <div className="cart-title-section">
            <ShoppingBag size={28} />
            <div>
              <h2>Your Order</h2>
              <p className="cart-subtitle">
                {itemCount} {itemCount === 1 ? 'item' : 'items'} • M{finalTotal.toFixed(2)}
              </p>
            </div>
          </div>
          <button className="close-cart-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-cart-icon">
              <ShoppingBag size={64} />
            </div>
            <h3>Your cart is empty</h3>
            <p>Add delicious items from our menu to get started!</p>
            <button className="btn btn-primary" onClick={onClose}>
              Browse Menu
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items-section">
              <div className="section-label">
                <span>ORDER ITEMS</span>
                <span className="item-count">({itemCount})</span>
              </div>
              
              <div className="cart-items">
                {cart.map(item => (
                  <div key={`${item.id}-${item.quantity}`} className="cart-item-card">
                    <div className="cart-item-image">
                      <img src={item.image} alt={item.name} />
                      {item.popular && (
                        <div className="popular-tag">
                          <Tag size={12} />
                          <span>Popular</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="cart-item-details">
                      <div className="item-header">
                        <h4>{item.name}</h4>
                        <div className="item-price-display">
                          <span className="unit-price">M{item.price.toFixed(2)} each</span>
                          <span className="total-price">M{(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      </div>
                      
                      <p className="item-description">{item.description}</p>
                      
                      <div className="item-controls">
                        <div className="quantity-controls">
                          <button 
                            className="quantity-btn decrease"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                          >
                            <Minus size={16} />
                          </button>
                          <span className="quantity-display">{item.quantity}</span>
                          <button 
                            className="quantity-btn increase"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            <Plus size={16} />
                          </button>
                        </div>
                        
                        <button 
                          className="remove-item-btn"
                          onClick={() => removeFromCart(item.id)}
                        >
                          <Trash2 size={18} />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="cart-summary-section">
              <div className="summary-card">
                <div className="summary-header">
                  <h3>Order Summary</h3>
                  <div className="delivery-estimate">
                    <Clock size={16} />
                    <span>Ready in 30-45 mins</span>
                  </div>
                </div>
                
                <div className="summary-details">
                  <div className="summary-row">
                    <span>Subtotal ({itemCount} items)</span>
                    <span className="price-value">M{subtotal.toFixed(2)}</span>
                  </div>
                  
                  <div className="summary-row">
                    <span>Delivery Fee</span>
                    <span className={`price-value ${deliveryFee === 0 ? 'free' : ''}`}>
                      {deliveryFee === 0 ? 'FREE' : `M${deliveryFee.toFixed(2)}`}
                    </span>
                  </div>
                  
                  <div className="summary-row">
                    <span>Service Fee</span>
                    <span className="price-value">M{serviceFee.toFixed(2)}</span>
                  </div>
                  
                  <div className="summary-divider"></div>
                  
                  <div className="summary-row total">
                    <span>Total Amount</span>
                    <span className="total-amount">M{finalTotal.toFixed(2)}</span>
                  </div>
                  
                  {deliveryFee === 0 && (
                    <div className="savings-badge">
                      <Tag size={16} />
                      <span>You saved M20.00 on delivery!</span>
                    </div>
                  )}
                </div>
                
                <div className="summary-actions">
                  <button className="btn btn-secondary" onClick={onClose}>
                    Continue Shopping
                  </button>
                  <button className="btn btn-primary" onClick={onCheckout}>
                    <span>Proceed to Checkout</span>
                    <span className="checkout-price">M{finalTotal.toFixed(2)}</span>
                  </button>
                </div>
                
                <div className="secure-checkout">
                  <div className="secure-icon">🔒</div>
                  <div>
                    <p className="secure-title">Secure Checkout</p>
                    <p className="secure-subtitle">Your order will be confirmed via phone</p>
                  </div>
                </div>
              </div>
              
              {deliveryFee > 0 && subtotal < 200 && (
                <div className="delivery-info-card">
                  <Truck size={24} />
                  <div>
                    <h4>Free Delivery Available</h4>
                    <p>Add M{(200 - subtotal).toFixed(2)} more to get free delivery</p>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;