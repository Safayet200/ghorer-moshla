import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getProductById, getImagePath, CATEGORIES } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import './ProductDetail.css';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProductById(id);
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { addToast } = useToast();

  const [selectedVariant, setSelectedVariant] = useState(0);
  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <div className="not-found-page">
        <h2>Product not found</h2>
        <p>The product you're looking for doesn't exist.</p>
        <Link to="/shop" className="btn btn-primary">Back to Shop</Link>
      </div>
    );
  }

  const variant = product.variants[selectedVariant];
  const wishlisted = isWishlisted(product.id);
  const category = CATEGORIES.find(c => c.id === product.category);

  const handleAddToCart = () => {
    addToCart(product, selectedVariant, qty);
    addToast(`${product.name_en} (${variant.size}${variant.unit}) added to cart!`);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedVariant, qty);
    navigate('/checkout');
  };

  return (
    <div className="product-detail-page">
      <div className="product-detail-inner">
        {/* Breadcrumb */}
        <nav className="breadcrumb" id="breadcrumb">
          <Link to="/">Home</Link>
          <span className="breadcrumb-sep">/</span>
          <Link to="/shop">Shop</Link>
          <span className="breadcrumb-sep">/</span>
          <Link to={`/shop?category=${product.category}`}>{category?.name_en}</Link>
          <span className="breadcrumb-sep">/</span>
          <span className="breadcrumb-current">{product.name_en}</span>
        </nav>

        <div className="product-detail-grid">
          {/* Image */}
          <div className="product-image-section">
            <div className="product-image-main" id="product-image-main">
              <img
                src={getImagePath(variant.image)}
                alt={`${product.name_en} ${variant.size}${variant.unit}`}
                className="product-detail-image"
              />
            </div>
            {product.variants.length > 1 && (
              <div className="product-image-thumbs">
                {product.variants.map((v, i) => (
                  <button
                    key={i}
                    className={`thumb ${i === selectedVariant ? 'active' : ''}`}
                    id={`variant-thumb-${i}`}
                    onClick={() => setSelectedVariant(i)}
                  >
                    <img src={getImagePath(v.image)} alt={`${v.size}${v.unit}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="product-info-section">
            <span className="product-category-badge" id="product-category-badge">
              {category?.icon} {category?.name_en}
            </span>
            <h1 className="product-detail-name">{product.name_en}</h1>
            <p className="product-detail-name-bn">{product.name_bn}</p>

            <div className="product-price-block">
              <span className="product-price-main" id="product-price">৳{variant.price}</span>
              <span className="product-price-unit">/ {variant.size}{variant.unit}</span>
            </div>

            <p className="product-description">{product.description}</p>

            {/* Size selector */}
            {product.variants.length > 1 && (
              <div className="variant-selector">
                <label className="variant-label">Size:</label>
                <div className="variant-options" id="variant-options">
                  {product.variants.map((v, i) => (
                    <button
                      key={i}
                      className={`variant-option ${i === selectedVariant ? 'active' : ''}`}
                      id={`variant-option-${i}`}
                      onClick={() => setSelectedVariant(i)}
                    >
                      {v.size}{v.unit}
                      <span className="variant-price">৳{v.price}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="qty-selector">
              <label className="variant-label">Quantity:</label>
              <div className="qty-controls" id="qty-controls">
                <button className="qty-btn" id="qty-minus" onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
                <span className="qty-value" id="qty-value">{qty}</span>
                <button className="qty-btn" id="qty-plus" onClick={() => setQty(q => q + 1)}>+</button>
              </div>
              <span className="qty-total">Total: ৳{variant.price * qty}</span>
            </div>

            {/* Actions */}
            <div className="product-actions">
              <button className="btn btn-primary btn-lg flex-1" id="add-to-cart-detail" onClick={handleAddToCart}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 01-8 0" />
                </svg>
                Add to Cart
              </button>
              <button className="btn btn-gold btn-lg flex-1" id="buy-now-btn" onClick={handleBuyNow}>
                Buy Now
              </button>
              <button
                className={`btn-wishlist-detail ${wishlisted ? 'active' : ''}`}
                id="wishlist-detail-btn"
                onClick={() => { toggleWishlist(product.id); addToast(wishlisted ? 'Removed from wishlist' : 'Added to wishlist!'); }}
                aria-label="Toggle wishlist"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill={wishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </button>
            </div>

            {/* Extra info */}
            <div className="product-extras">
              <div className="extra-item">
                <span>🚚</span> Free delivery over ৳500
              </div>
              <div className="extra-item">
                <span>🔄</span> Easy returns within 7 days
              </div>
              <div className="extra-item">
                <span>🌿</span> 100% Natural & Pure
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
