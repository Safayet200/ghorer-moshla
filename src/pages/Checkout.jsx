import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { getImagePath } from '../data/products';
import { createOrder } from '../services/orders';
import './Checkout.css';

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const { currentUser } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({ 
    name: currentUser?.displayName || '', 
    phone: '', 
    email: currentUser?.email || '', 
    address: '', 
    city: '', 
    notes: '' 
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  const deliveryFee = cartTotal >= 500 ? 0 : 60;
  const grandTotal = cartTotal + deliveryFee;

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) {
      setErrors(prev => ({ ...prev, [e.target.name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.phone.trim()) newErrors.phone = 'Phone number is required';
    else if (!/^[0-9+\-\s]{10,15}$/.test(form.phone.trim())) newErrors.phone = 'Enter a valid phone number';
    if (!form.address.trim()) newErrors.address = 'Address is required';
    if (!form.city.trim()) newErrors.city = 'City is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    
    try {
      setLoading(true);
      
      const orderData = {
        userId: currentUser?.uid || 'guest',
        customer: {
          name: form.name,
          phone: form.phone,
          email: form.email,
          address: form.address,
          city: form.city,
          notes: form.notes
        },
        items: cart.map(item => ({
          productId: item.productId,
          name: item.name_en,
          variant: `${item.size}${item.unit}`,
          price: item.price,
          quantity: item.qty,
          image: item.image
        })),
        pricing: {
          subtotal: cartTotal,
          deliveryFee: deliveryFee,
          total: grandTotal
        },
        paymentMethod: 'Cash on Delivery'
      };

      const orderId = await createOrder(orderData);
      
      setOrderNumber(orderId);
      setOrderPlaced(true);
      clearCart();
      addToast('Order placed successfully! 🎉', 'success');
    } catch (error) {
      addToast(`Failed: ${error.message || 'Please try again'}`, 'error');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0 && !orderPlaced) {
    return (
      <div className="checkout-page">
        <div className="checkout-inner">
          <div className="checkout-empty">
            <span className="empty-icon">📦</span>
            <h2>Nothing to checkout</h2>
            <p>Your cart is empty. Add some products first!</p>
            <Link to="/shop" className="btn btn-primary">Shop Now</Link>
          </div>
        </div>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="checkout-page">
        <div className="checkout-inner">
          <div className="order-success" id="order-success">
            <div className="success-icon-wrap">
              <span className="success-icon">✓</span>
            </div>
            <h2>Order Placed Successfully!</h2>
            <p className="order-number-label">Order Number</p>
            <p className="order-number" id="order-number">{orderNumber}</p>
            <p className="success-message">
              Thank you, <strong>{form.name}</strong>! We'll contact you at <strong>{form.phone}</strong> to confirm your order.
            </p>
            <div className="success-actions">
              <Link to="/shop" className="btn btn-primary" id="continue-after-order">Continue Shopping</Link>
              <Link to="/" className="btn btn-outline" id="go-home-after-order">Go Home</Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-inner">
        <h1 className="checkout-title">Checkout</h1>

        <div className="checkout-layout">
          {/* Shipping Form */}
          <form className="checkout-form" id="checkout-form" onSubmit={handleSubmit}>
            <h3 className="form-section-title">Shipping Information</h3>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="checkout-name">Full Name *</label>
                <input
                  type="text"
                  id="checkout-name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="আপনার নাম"
                  className={errors.name ? 'error' : ''}
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="checkout-phone">Phone Number *</label>
                <input
                  type="tel"
                  id="checkout-phone"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="01XXXXXXXXX"
                  className={errors.phone ? 'error' : ''}
                />
                {errors.phone && <span className="form-error">{errors.phone}</span>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="checkout-email">Email (optional)</label>
              <input
                type="email"
                id="checkout-email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="email@example.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="checkout-address">Delivery Address *</label>
              <textarea
                id="checkout-address"
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="House, Road, Area..."
                rows="3"
                className={errors.address ? 'error' : ''}
              />
              {errors.address && <span className="form-error">{errors.address}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="checkout-city">City *</label>
                <select
                  id="checkout-city"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  className={errors.city ? 'error' : ''}
                >
                  <option value="">Select City</option>
                  <option value="Dhaka">Dhaka</option>
                  <option value="Chittagong">Chittagong</option>
                  <option value="Sylhet">Sylhet</option>
                  <option value="Rajshahi">Rajshahi</option>
                  <option value="Khulna">Khulna</option>
                  <option value="Barisal">Barisal</option>
                  <option value="Rangpur">Rangpur</option>
                  <option value="Mymensingh">Mymensingh</option>
                </select>
                {errors.city && <span className="form-error">{errors.city}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="checkout-notes">Order Notes</label>
                <input
                  type="text"
                  id="checkout-notes"
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  placeholder="Any special instructions..."
                />
              </div>
            </div>

            <div className="payment-section">
              <h3 className="form-section-title">Payment Method</h3>
              <div className="payment-option active" id="payment-cod">
                <span className="payment-radio"></span>
                <span className="payment-label">💵 Cash on Delivery</span>
              </div>
            </div>

            <button 
              disabled={loading} 
              type="submit" 
              className="btn btn-primary btn-lg btn-full" 
              id="place-order-btn"
            >
              {loading ? 'Processing Order...' : `Place Order — ৳${grandTotal}`}
            </button>
          </form>

          {/* Order Summary */}
          <div className="checkout-summary" id="checkout-summary">
            <h3 className="summary-title">Order Summary</h3>
            <div className="checkout-items">
              {cart.map(item => (
                <div key={item.key} className="checkout-item">
                  <div className="checkout-item-image">
                    <img src={getImagePath(item.image)} alt={item.name_en} />
                    <span className="checkout-item-qty">{item.qty}</span>
                  </div>
                  <div className="checkout-item-info">
                    <span className="checkout-item-name">{item.name_en}</span>
                    <span className="checkout-item-size">{item.size}{item.unit}</span>
                  </div>
                  <span className="checkout-item-price">৳{item.price * item.qty}</span>
                </div>
              ))}
            </div>
            <div className="summary-divider"></div>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>৳{cartTotal}</span>
            </div>
            <div className="summary-row">
              <span>Delivery</span>
              <span className={deliveryFee === 0 ? 'text-green' : ''}>
                {deliveryFee === 0 ? 'Free' : `৳${deliveryFee}`}
              </span>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-row summary-total">
              <span>Total</span>
              <span>৳{grandTotal}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
