import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { getImagePath } from '../data/products';
import './Cart.css';

export default function Cart() {
  const { cart, removeFromCart, updateQty, clearCart, cartTotal } = useCart();
  const { addToast } = useToast();

  const deliveryFee = cartTotal >= 500 ? 0 : 60;
  const grandTotal = cartTotal + deliveryFee;

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <div className="cart-inner">
          <div className="cart-empty" id="cart-empty">
            <span className="empty-icon">🛒</span>
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added any products yet.</p>
            <Link to="/shop" className="btn btn-primary" id="continue-shopping-btn">Continue Shopping</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-inner">
        <div className="cart-header">
          <h1 className="cart-title">Shopping Cart</h1>
          <button
            className="btn btn-outline btn-sm"
            id="clear-cart-btn"
            onClick={() => { clearCart(); addToast('Cart cleared'); }}
          >
            Clear Cart
          </button>
        </div>

        <div className="cart-layout">
          {/* Cart items */}
          <div className="cart-items" id="cart-items">
            {cart.map(item => (
              <div key={item.key} className="cart-item" id={`cart-item-${item.key}`}>
                <div className="cart-item-image">
                  <img src={getImagePath(item.image)} alt={item.name_en} />
                </div>
                <div className="cart-item-info">
                  <Link to={`/product/${item.productId}`} className="cart-item-name">{item.name_en}</Link>
                  <p className="cart-item-name-bn">{item.name_bn}</p>
                  <span className="cart-item-size">{item.size}{item.unit}</span>
                </div>
                <div className="cart-item-qty">
                  <button className="qty-btn" onClick={() => updateQty(item.key, item.qty - 1)}>−</button>
                  <span className="qty-value">{item.qty}</span>
                  <button className="qty-btn" onClick={() => updateQty(item.key, item.qty + 1)}>+</button>
                </div>
                <div className="cart-item-price">
                  <span className="item-total">৳{item.price * item.qty}</span>
                  {item.qty > 1 && <span className="item-unit-price">৳{item.price} each</span>}
                </div>
                <button
                  className="cart-item-remove"
                  onClick={() => { removeFromCart(item.key); addToast(`${item.name_en} removed from cart`); }}
                  aria-label="Remove item"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                  </svg>
                </button>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="cart-summary" id="cart-summary">
            <h3 className="summary-title">Order Summary</h3>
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
            {deliveryFee > 0 && (
              <p className="free-delivery-hint">Add ৳{500 - cartTotal} more for free delivery</p>
            )}
            <div className="summary-divider"></div>
            <div className="summary-row summary-total">
              <span>Total</span>
              <span>৳{grandTotal}</span>
            </div>
            <Link to="/checkout" className="btn btn-primary btn-lg btn-full" id="checkout-btn">
              Proceed to Checkout
            </Link>
            <Link to="/shop" className="btn btn-outline btn-full" id="continue-shopping-btn2">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
