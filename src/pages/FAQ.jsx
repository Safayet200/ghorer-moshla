import React from 'react';
import './InfoPage.css';

export default function FAQ() {
  const faqs = [
    {
      q: "Are your spices 100% natural?",
      a: "Yes, absolutely! We take pride in sourcing the highest quality raw ingredients. Our spices are ground without any artificial colors, preservatives, or fillers. What you get is pure, authentic spice just like it was made at home."
    },
    {
      q: "Where do you deliver?",
      a: "We currently deliver all across Bangladesh. Whether you are in Dhaka or a remote village, our courier partners will reach your doorstep."
    },
    {
      q: "How long does delivery take?",
      a: "For orders within Dhaka city, delivery typically takes 24-48 hours. For orders outside Dhaka, it takes around 3-5 working days."
    },
    {
      q: "Can I track my order?",
      a: "Once your order is shipped, you will receive a confirmation message. You can check your order status in the 'My Orders' section of your profile."
    },
    {
      q: "Do you offer cash on delivery?",
      a: "Yes, we offer Cash on Delivery (COD) services nationwide. You can also pay via bKash or other digital methods during checkout."
    },
    {
      q: "How should I store the spices?",
      a: "To maintain maximum freshness and aroma, we recommend storing our spices in airtight glass containers in a cool, dry place away from direct sunlight."
    }
  ];

  return (
    <div className="info-page">
      <div className="info-container">
        <header className="info-header">
          <h1 className="info-title">Frequently Asked Questions</h1>
          <p className="info-subtitle">Everything you need to know about Ghorer Moshla</p>
        </header>

        <div className="info-section">
          {faqs.map((faq, index) => (
            <div key={index} className="faq-item">
              <h3 className="faq-question">{faq.q}</h3>
              <p className="faq-answer">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
