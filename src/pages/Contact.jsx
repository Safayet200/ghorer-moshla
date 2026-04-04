import { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [result, setResult] = useState("");
  const [status, setStatus] = useState(null); // 'success', 'error', 'submitting'

  const onSubmit = async (event) => {
    event.preventDefault();
    setStatus('submitting');
    setResult("Sending your message...");
    
    const formData = new FormData(event.target);
    const object = Object.fromEntries(formData);
    object.access_key = "4c95c31c-88f9-4b48-85c3-338c483885a7";
    
    // Improve Gmail and universal classification
    object.from_name = object.name;
    object.reply_to = object.email;
    object.subject = `New Message from ${object.name} - Ghorer Moshla Contact Form`;
    
    const json = JSON.stringify(object);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: json
      });

      const data = await response.json();

      if (data.success) {
        setStatus('success');
        setResult("Message sent successfully! We'll get back to you soon.");
        event.target.reset();
      } else {
        console.error("Web3Forms Error:", data);
        setStatus('error');
        setResult(data.message || "Submission failed. Please try again.");
      }
    } catch (error) {
      console.error("Connection Error:", error);
      setStatus('error');
      setResult("Network error. Please check your connection.");
    }
  };

  return (
    <div className="contact-page">
      <div className="contact-container">
        <div className="contact-header">
          <h1 className="contact-title">Get in <span className="highlight">Touch</span></h1>
          <p className="contact-subtitle">Have questions about our spices? We'd love to hear from you.</p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <div className="info-card">
              <div className="info-icon">📍</div>
              <div className="info-text">
                <h3>Our Location</h3>
                <p>Dhaka, Bangladesh</p>
              </div>
            </div>
            <div className="info-card">
              <div className="info-icon">📧</div>
              <div className="info-text">
                <h3>Email Us</h3>
                <p>info@ghorermoshla.com</p>
              </div>
            </div>
            <div className="info-card">
              <div className="info-icon">📞</div>
              <div className="info-text">
                <h3>Call Us</h3>
                <p>+880 1788-899558</p>
              </div>
            </div>
            
            <div className="social-connect">
              <h3>Connect with us</h3>
              <div className="social-icons">
                <a href="https://www.facebook.com/GhorerMasalaBD" target="_blank" rel="noopener noreferrer" className="social-dot" aria-label="Facebook">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
                </a>
                <a href="#" onClick={e => e.preventDefault()} className="social-dot" aria-label="Instagram">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                </a>
                <a href="#" onClick={e => e.preventDefault()} className="social-dot" aria-label="WhatsApp">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                </a>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={onSubmit}>
            <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input type="text" id="name" name="name" placeholder="John Doe" required />
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" name="email" placeholder="john@example.com" required />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input type="text" id="subject" name="subject" placeholder="How can we help?" required />
            </div>
            
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" placeholder="Your message here..." required></textarea>
            </div>

            <button type="submit" className="btn btn-primary btn-block" disabled={status === 'submitting'}>
              {status === 'submitting' ? 'Sending...' : 'Send Message'}
            </button>

            {result && (
              <div className={`form-result ${status}`}>
                {status === 'success' && <span className="result-icon">✓</span>}
                {status === 'error' && <span className="result-icon">✕</span>}
                {result}
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
