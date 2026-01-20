// src/components/DeliveryPrices.js
import React from 'react';
import { Truck, MapPin, Navigation, Package, Clock, Wallet } from 'lucide-react';

const DeliveryPrices = () => {
  const deliveryZones = [
    {
      price: 'M10',
      title: 'Standard Delivery Zone',
      description: 'Within city center and main areas',
      icon: <MapPin size={24} />,
      areas: [
        'City Center',
        'Maseru East',
        'Maseru West',
        'Moshoeshoe 2',
        'Station',
        'Florida',
        'Maseru Mall',
        'Old Europa',
        'Lower Thetsane',
        'And All in Range'
      ]
    },
    {
      price: 'M20',
      title: 'Extended Delivery Zone',
      description: 'South and North side areas',
      icon: <Navigation size={24} />,
      sections: [
        {
          title: 'SOUTH SIDE FROM THABONG & LOWER THETSANE TO:',
          areas: [
            'Ha-Pita Santon',
            'Legele stopong se seholo',
            'Lithabaneng Twistas',
            'Qoaling Lebaleng',
            'Tsolo - Lekhaleng',
            'Lesia - Sekolong'
          ]
        },
        {
          title: 'NORTH SIDE FROM MOOKOLI TO:',
          areas: [
            'Isosane Setopong sa Khale',
            'Khubetsoana Lerakong',
            'Naleli - Letamong'
          ]
        }
      ]
    },
    {
      price: 'M30',
      title: 'Long Distance Delivery',
      description: '6km – 10 km distance',
      icon: <Truck size={24} />,
      areas: ['All areas 6-10km from city center'],
      note: 'Exact distance calculation applied'
    }
  ];

  const freeDeliveryInfo = {
    minimum: 'M350',
    description: 'Free delivery on orders M350 or above',
    note: 'Applies to all delivery zones',
    icon: <Package size={24} />
  };

  const deliveryInfo = [
    {
      icon: <Clock size={24} />,
      title: 'Delivery Time',
      description: '30-45 minutes within city center',
      details: 'Extended zones: 45-60 minutes'
    },
    {
      icon: <Wallet size={24} />,
      title: 'Payment Options',
      description: 'Cash on delivery',
      details: 'Card payments accepted'
    }
  ];

  return (
    <section className="delivery-prices" id="delivery">
      <div className="container">
        <div className="section-header">
          <div className="section-label">
            <Truck size={24} />
            <span>Delivery Information</span>
          </div>
          <h2 className="section-title">Delivery Prices & Zones</h2>
          <p className="section-description">
            We deliver across Maseru with clear, transparent pricing. 
            Check your delivery zone below.
          </p>
        </div>

        <div className="delivery-cards">
          {deliveryZones.map((zone, index) => (
            <div key={index} className="delivery-card">
              <div className="card-header">
                <div className="price-badge">
                  <span className="price">{zone.price}</span>
                  <span className="price-label">Delivery Fee</span>
                </div>
                <div className="zone-icon">{zone.icon}</div>
              </div>
              
              <div className="card-content">
                <h3 className="zone-title">{zone.title}</h3>
                <p className="zone-description">{zone.description}</p>
                
                {zone.areas && (
                  <div className="areas-list">
                    <h4>Areas Included:</h4>
                    <ul>
                      {zone.areas.map((area, idx) => (
                        <li key={idx}>
                          <span className="area-icon">📍</span>
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                
                {zone.sections && (
                  <div className="zone-sections">
                    {zone.sections.map((section, idx) => (
                      <div key={idx} className="section">
                        <h4>{section.title}</h4>
                        <ul>
                          {section.areas.map((area, areaIdx) => (
                            <li key={areaIdx}>
                              <span className="area-icon">📍</span>
                              <span>{area}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
                
                {zone.note && (
                  <div className="zone-note">
                    <span>💡 {zone.note}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="free-delivery-card">
          <div className="free-delivery-badge">
            <span className="free-icon">🎉</span>
            <div className="free-content">
              <h3>FREE DELIVERY</h3>
              <p>On orders {freeDeliveryInfo.minimum} or above</p>
              <span className="free-note">{freeDeliveryInfo.note}</span>
            </div>
            <div className="minimum-amount">
              <span className="amount">{freeDeliveryInfo.minimum}</span>
              <span className="label">Minimum Order</span>
            </div>
          </div>
          
          <div className="delivery-tips">
            <h4>💡 Delivery Tips:</h4>
            <ul>
              <li>Provide clear address with landmarks</li>
              <li>Keep your phone nearby for delivery updates</li>
              <li>Delivery time starts after order confirmation</li>
              <li>Contact us if delivery exceeds estimated time</li>
            </ul>
          </div>
        </div>

        <div className="delivery-info-cards">
          {deliveryInfo.map((info, index) => (
            <div key={index} className="info-card">
              <div className="info-icon">{info.icon}</div>
              <h3>{info.title}</h3>
              <p className="info-description">{info.description}</p>
              <p className="info-details">{info.details}</p>
            </div>
          ))}
        </div>

        <div className="delivery-notice">
          <div className="notice-icon">📞</div>
          <div className="notice-content">
            <h4>Need Help With Delivery?</h4>
            <p>Call us at <strong>5814 1890</strong> or <strong>6895 7418</strong> for delivery inquiries and order tracking.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeliveryPrices;