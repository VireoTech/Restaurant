// src/components/DeliveryFeeCalculator.js
import React from 'react';
import { Package, Truck, Gift } from 'lucide-react';

const DeliveryFeeCalculator = ({ subtotal }) => {
  const calculateDeliveryFee = () => {
    if (subtotal >= 350) return { fee: 0, type: 'free', next: null };
    if (subtotal >= 200) return { fee: 10, type: 'm10', next: 350 };
    if (subtotal >= 100) return { fee: 20, type: 'm20', next: 200 };
    return { fee: 30, type: 'm30', next: 100 };
  };

  const deliveryInfo = calculateDeliveryFee();
  const progress = Math.min((subtotal / 350) * 100, 100);
  const amountToFree = deliveryInfo.next ? (deliveryInfo.next - subtotal) : 0;

  return (
    <div className="delivery-fee-calculator">
      <div className="delivery-fee-header">
        <Truck size={20} />
        <h4>Delivery Fee Calculator</h4>
      </div>
      
      <div className="delivery-fee-progress">
        <Package size={20} />
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <Gift size={20} />
      </div>
      
      {deliveryInfo.fee === 0 ? (
        <p className="delivery-free">
          🎉 <strong>FREE DELIVERY!</strong> Your order qualifies for free delivery.
        </p>
      ) : (
        <>
          <p className="delivery-current">
            Current delivery fee: <strong>M{deliveryInfo.fee.toFixed(2)}</strong>
          </p>
          {amountToFree > 0 && (
            <p className="delivery-next">
              Add <strong>M{amountToFree.toFixed(2)}</strong> more to 
              {deliveryInfo.next === 200 ? ' reduce to M10 delivery' : 
               deliveryInfo.next === 350 ? ' get FREE delivery' : 
               ' qualify for M20 delivery'}
            </p>
          )}
        </>
      )}
      
      <div className="delivery-tiers">
        <div className={`tier ${subtotal >= 100 ? 'active' : ''}`}>
          <span>M100+</span>
          <span>M30 delivery</span>
        </div>
        <div className={`tier ${subtotal >= 200 ? 'active' : ''}`}>
          <span>M200+</span>
          <span>M10 delivery</span>
        </div>
        <div className={`tier ${subtotal >= 350 ? 'active' : ''}`}>
          <span>M350+</span>
          <span>FREE delivery</span>
        </div>
      </div>
    </div>
  );
};

export default DeliveryFeeCalculator;