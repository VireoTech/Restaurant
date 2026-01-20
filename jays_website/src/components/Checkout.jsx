// src/components/Checkout.js
import React, { useState } from 'react';
import { 
  X, MapPin, Clock, User, Phone, Mail, CreditCard, 
  Smartphone, Truck, CheckCircle, MessageCircle
} from 'lucide-react';

const Checkout = ({ cart, total, onClose, onOrderConfirm }) => {
  const [step, setStep] = useState(1);
  const [orderType, setOrderType] = useState('delivery');
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    area: '',
    notes: '',
    deliveryZone: 'maseru-central',
    deliveryTime: 'asap'
  });

  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const serviceFee = 5.00;
  
  // Calculate delivery fee based on your App.jsx logic
  const calculateDeliveryFee = (amount, area = '') => {
    if (amount >= 350) return 0;
    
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
    
    if (amount >= 200) return 10;
    if (amount >= 100) return 20;
    return 30;
  };

  const deliveryFee = orderType === 'delivery' ? calculateDeliveryFee(subtotal, formData.area) : 0;
  const finalTotal = subtotal + serviceFee + deliveryFee;

  const deliveryZones = [
    { id: 'city-center', name: 'City Center', time: '30-45 mins' },
    { id: 'maseru-east', name: 'Maseru East', time: '35-50 mins' },
    { id: 'maseru-west', name: 'Maseru West', time: '35-50 mins' },
    { id: 'maseru-north', name: 'Maseru North', time: '40-55 mins' },
    { id: 'maseru-south', name: 'Maseru South', time: '40-55 mins' },
    { id: 'ha-thetsane', name: 'Ha Thetsane', time: '45-60 mins' },
    { id: 'mazenod', name: 'Mazenod', time: '45-60 mins' }
  ];

  const deliveryTimes = [
    { id: 'asap', label: 'ASAP (30-45 mins)', time: '30-45 mins' },
    { id: '30min', label: 'In 30 minutes' },
    { id: '45min', label: 'In 45 minutes' },
    { id: '1hour', label: 'In 1 hour' },
    { id: 'specific', label: 'Specific time' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: value,
      // Update area when delivery zone changes
      ...(name === 'deliveryZone' ? { area: value } : {})
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (step === 2 && (!formData.name || !formData.phone)) {
      alert('Please fill in your name and phone number');
      return;
    }
    
    if (step === 3) {
      setIsSubmitting(true);
      
      // Prepare order data
      const orderData = {
        orderNumber: `FB${Date.now().toString().slice(-6)}`,
        customer: {
          name: formData.name,
          phone: formData.phone,
          email: formData.email || '',
          notes: formData.notes || ''
        },
        delivery: {
          type: orderType,
          address: orderType === 'delivery' ? formData.address : 'Pickup at store',
          area: formData.area || formData.deliveryZone || '',
          time: formData.deliveryTime || 'ASAP'
        },
        items: cart.map(item => ({
          name: item.name,
          quantity: item.quantity,
          price: item.price,
          total: item.price * item.quantity
        })),
        payment: {
          method: paymentMethod
        },
        totals: {
          subtotal: subtotal,
          serviceFee: serviceFee,
          deliveryFee: deliveryFee,
          total: finalTotal
        }
      };
      
      // Call the onOrderConfirm prop to send to WhatsApp
      if (onOrderConfirm) {
        onOrderConfirm(orderData);
      }
      
      // Reset submitting state after a delay
      setTimeout(() => {
        setIsSubmitting(false);
      }, 2000);
    } else {
      // Go to next step
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const selectedZone = deliveryZones.find(zone => zone.id === formData.deliveryZone);
  const selectedTime = deliveryTimes.find(time => time.id === formData.deliveryTime);

  return (
    <div className="checkout-modal">
      <div className="checkout-overlay" onClick={onClose}></div>
      <div className="checkout-container">
        <div className="checkout-header">
          <div className="header-content">
            <h2>Checkout</h2>
            <div className="order-steps">
              <div className={`step ${step >= 1 ? 'active' : ''}`}>
                <div className="step-number">1</div>
                <span>Delivery</span>
              </div>
              <div className="step-line"></div>
              <div className={`step ${step >= 2 ? 'active' : ''}`}>
                <div className="step-number">2</div>
                <span>Details</span>
              </div>
              <div className="step-line"></div>
              <div className={`step ${step >= 3 ? 'active' : ''}`}>
                <div className="step-number">3</div>
                <span>Payment</span>
              </div>
            </div>
          </div>
          <button className="close-checkout-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <form className="checkout-form" onSubmit={handleSubmit}>
          {step === 1 && (
            <div className="form-section">
              <div className="section-header">
                <h3>Order Type & Delivery</h3>
              </div>

              <div className="order-type-options">
                <div 
                  className={`order-type-option ${orderType === 'delivery' ? 'active' : ''}`}
                  onClick={() => setOrderType('delivery')}
                >
                  <div className="option-icon">
                    <Truck size={32} />
                  </div>
                  <div className="option-header">
                    <h4>Delivery</h4>
                    <span className="option-tag">Most Popular</span>
                  </div>
                  <p className="option-description">Fresh food delivered to your door</p>
                  <div className="option-details">
                    Delivery Fee: M{deliveryFee.toFixed(2)}
                    {subtotal >= 350 && ' (FREE over M350)'}
                  </div>
                </div>

                <div 
                  className={`order-type-option ${orderType === 'pickup' ? 'active' : ''}`}
                  onClick={() => setOrderType('pickup')}
                >
                  <div className="option-icon">
                    <MapPin size={32} />
                  </div>
                  <div className="option-header">
                    <h4>Pickup</h4>
                  </div>
                  <p className="option-description">Pick up your order at our location</p>
                  <div className="option-details">
                    Pickup in 15-20 minutes
                  </div>
                </div>
              </div>

              {orderType === 'delivery' && (
                <>
                  <div className="form-group mt-4">
                    <label htmlFor="deliveryZone">
                      <MapPin size={16} />
                      Delivery Zone
                    </label>
                    <select 
                      id="deliveryZone"
                      name="deliveryZone"
                      value={formData.deliveryZone}
                      onChange={handleInputChange}
                      className="form-input"
                      required
                    >
                      <option value="">Select your area</option>
                      {deliveryZones.map(zone => (
                        <option key={zone.id} value={zone.id}>
                          {zone.name} - {zone.time}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="deliveryTime">
                      <Clock size={16} />
                      Delivery Time
                    </label>
                    <select 
                      id="deliveryTime"
                      name="deliveryTime"
                      value={formData.deliveryTime}
                      onChange={handleInputChange}
                      className="form-input"
                      required
                    >
                      {deliveryTimes.map(time => (
                        <option key={time.id} value={time.id}>
                          {time.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="address">
                      <MapPin size={16} />
                      Delivery Address
                    </label>
                    <textarea 
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="form-textarea"
                      placeholder="Enter your full delivery address including landmarks"
                      rows="3"
                      required
                    />
                  </div>

                  <div className="delivery-fee-calculator">
                    <h4>Delivery Fee Calculator</h4>
                    <div className="delivery-fee-progress">
                      <div className="progress-bar">
                        <div 
                          className="progress-fill" 
                          style={{ width: `${Math.min((subtotal / 350) * 100, 100)}%` }}
                        ></div>
                      </div>
                      <span>M{subtotal.toFixed(2)} / M350</span>
                    </div>
                    <p>
                      {subtotal >= 350 
                        ? `🎉 You qualify for FREE delivery!` 
                        : `Add M${(350 - subtotal).toFixed(2)} more to get FREE delivery`}
                    </p>
                  </div>
                </>
              )}
            </div>
          )}

          {step === 2 && (
            <div className="form-section">
              <div className="section-header">
                <h3>Contact Information</h3>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">
                    <User size={16} />
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Your full name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">
                    <Phone size={16} />
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="+266 1234 5678"
                    required
                  />
                  <small className="phone-note">
                    📱 This number will be used for order confirmation
                  </small>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="email">
                  <Mail size={16} />
                  Email Address (Optional)
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="your@email.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="notes">
                  <span>📝</span>
                  Special Instructions
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  className="form-textarea"
                  placeholder="Any special instructions for your order..."
                  rows="3"
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="form-section">
              <div className="section-header">
                <h3>Payment Method</h3>
              </div>

              <div className="payment-options">
                <div 
                  className={`payment-option ${paymentMethod === 'cash' ? 'active' : ''}`}
                  onClick={() => setPaymentMethod('cash')}
                >
                  <div className="payment-icon">💵</div>
                  <div className="payment-content">
                    <h4>Cash on Delivery</h4>
                    <p>Pay with cash when your order arrives</p>
                  </div>
                </div>

                <div 
                  className={`payment-option ${paymentMethod === 'ecocash' ? 'active' : ''}`}
                  onClick={() => setPaymentMethod('ecocash')}
                >
                  <div className="payment-icon">
                    <Smartphone size={32} />
                  </div>
                  <div className="payment-content">
                    <h4>EcoCash</h4>
                    <p>Pay via EcoCash mobile money</p>
                  </div>
                </div>

                <div 
                  className={`payment-option ${paymentMethod === 'credit' ? 'active' : ''}`}
                  onClick={() => setPaymentMethod('credit')}
                >
                  <div className="payment-icon">
                    <CreditCard size={32} />
                  </div>
                  <div className="payment-content">
                    <h4>Credit/Debit Card</h4>
                    <p>Pay securely with your card</p>
                  </div>
                </div>

                <div 
                  className={`payment-option ${paymentMethod === 'bank' ? 'active' : ''}`}
                  onClick={() => setPaymentMethod('bank')}
                >
                  <div className="payment-icon">🏦</div>
                  <div className="payment-content">
                    <h4>Bank Transfer</h4>
                    <p>Transfer to our bank account</p>
                  </div>
                </div>
              </div>

              <div className="order-summary-section">
                <div className="section-header">
                  <div className="header-left">
                    <h3>Order Summary</h3>
                    <span className="item-count">{itemCount} items</span>
                  </div>
                  <div className="order-total-preview">M{finalTotal.toFixed(2)}</div>
                </div>

                <div className="order-items-list">
                  {cart.map(item => (
                    <div key={item.id} className="order-item-summary">
                      <div className="item-info">
                        <span className="item-name">{item.name}</span>
                        <div className="item-quantity-price">
                          <span className="item-quantity">{item.quantity}</span>
                          <span className="item-unit-price">× M{item.price.toFixed(2)}</span>
                        </div>
                      </div>
                      <div className="item-price">M{(item.price * item.quantity).toFixed(2)}</div>
                    </div>
                  ))}
                </div>

                <div className="summary-totals">
                  <div className="total-row">
                    <span>Subtotal</span>
                    <span className="price">M{subtotal.toFixed(2)}</span>
                  </div>
                  
                  <div className="total-row">
                    <span>Service Fee</span>
                    <span className="price">M{serviceFee.toFixed(2)}</span>
                  </div>
                  
                  {orderType === 'delivery' && (
                    <div className="total-row">
                      <span>Delivery Fee</span>
                      <span className={`price ${deliveryFee === 0 ? 'free' : ''}`}>
                        {deliveryFee === 0 ? 'FREE' : `M${deliveryFee.toFixed(2)}`}
                      </span>
                    </div>
                  )}

                  {deliveryFee === 0 && orderType === 'delivery' && (
                    <div className="total-row savings">
                      <span>Delivery Savings</span>
                      <span className="savings-amount">- M{calculateDeliveryFee(349).toFixed(2)}</span>
                    </div>
                  )}

                  <div className="total-divider"></div>

                  <div className="total-row final">
                    <span>Total Amount</span>
                    <span className="final-total">M{finalTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="whatsapp-notice">
                <div className="whatsapp-icon">
                  <MessageCircle size={24} />
                </div>
                <div>
                  <h4 className="whatsapp-title">WhatsApp Order Confirmation</h4>
                  <p className="whatsapp-subtitle">
                    Your order will be sent to our WhatsApp for confirmation. Please keep your WhatsApp open to receive order updates.
                  </p>
                </div>
              </div>

              <div className="security-notice">
                <div className="security-icon">
                  <CheckCircle size={24} />
                </div>
                <div>
                  <h4 className="security-title">Secure Order Guarantee</h4>
                  <p className="security-description">
                    Your order will be confirmed via WhatsApp within 5 minutes. 
                    All payments are secure and protected.
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="form-actions">
            {step > 1 && (
              <button 
                type="button" 
                className="btn btn-secondary" 
                onClick={handleBack} 
                disabled={isSubmitting}
              >
                Back
              </button>
            )}
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span>Sending to WhatsApp...</span>
                  <div className="spinner"></div>
                </>
              ) : step === 3 ? (
                <>
                  <MessageCircle size={20} />
                  <span>Confirm & Send via WhatsApp</span>
                  <span>M{finalTotal.toFixed(2)}</span>
                </>
              ) : (
                'Continue to Next Step'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;