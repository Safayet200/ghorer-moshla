import React from 'react';
import './InfoPage.css';

export default function Shipping() {
  return (
    <div className="info-page">
      <div className="info-container">
        <header className="info-header">
          <h1 className="info-title">Shipping Information</h1>
          <p className="info-subtitle">How we get our products to your kitchen</p>
        </header>

        <div className="info-section">
          <h2>Delivery Timelines</h2>
          <p>We strive to get your spices to you as fresh as possible. Our delivery schedules are as follows:</p>
          <ul>
            <li><strong>Inside Dhaka:</strong> 24 to 48 hours.</li>
            <li><strong>Outside Dhaka:</strong> 3 to 5 working days.</li>
          </ul>
          <p><small>*Please note that delivery times may vary during public holidays or extreme weather conditions.</small></p>
        </div>

        <div className="info-section">
          <h2>Shipping Charges</h2>
          <ul>
            <li><strong>Inside Dhaka:</strong> ৳60</li>
            <li><strong>Outside Dhaka:</strong> ৳120</li>
            <li><strong>Free Shipping:</strong> On orders over ৳2000.</li>
          </ul>
        </div>

        <div className="info-section">
          <h2>Packaging</h2>
          <p>All our products are carefully packed in food-grade packaging to preserve aroma, flavor, and hygiene during transit. For fragile items like Ghee, we use extra protective layering to prevent leakage.</p>
        </div>

        <div className="info-section">
          <h2>Order Tracking</h2>
          <p>Once your order is processed and handed over to our delivery partner, you will receive an SMS with tracking details. You can also monitor your order history in your account dashboard.</p>
        </div>
      </div>
    </div>
  );
}
