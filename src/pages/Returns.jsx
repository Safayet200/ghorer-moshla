import React from 'react';
import './InfoPage.css';

export default function Returns() {
  return (
    <div className="info-page">
      <div className="info-container">
        <header className="info-header">
          <h1 className="info-title">Returns & Refunds</h1>
          <p className="info-subtitle">Our commitment to your satisfaction</p>
        </header>

        <div className="info-section">
          <h2>Return Policy</h2>
          <p>We want you to love our products. If you are not completely satisfied, we are here to help.</p>
          <ul>
            <li>Returns are accepted within 7 days of delivery.</li>
            <li>Products must be in their original, unopened packaging.</li>
            <li>For hygiene reasons, we cannot accept returns for products that have been opened or partially consumed.</li>
          </ul>
        </div>

        <div className="info-section">
          <h2>Damaged or Wrong Items</h2>
          <p>If you receive a damaged product or the wrong item, please contact us immediately (ideally within 24 hours of delivery). We will arrange for a replacement or a full refund at no extra cost to you.</p>
        </div>

        <div className="info-section">
          <h2>How to Start a Return</h2>
          <p>To initiate a return, please call our customer support at +880 1788-899558 or email us at support@ghorermoshla.com with your order number and photo of the product.</p>
        </div>

        <div className="info-section">
          <h2>Refund Process</h2>
          <p>Once your return is received and inspected, we will notify you of the approval or rejection of your refund. Approved refunds will be processed via bKash or original payment method within 3-5 working days.</p>
        </div>
      </div>
    </div>
  );
}
