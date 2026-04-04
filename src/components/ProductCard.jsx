import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { getImagePath } from '../data/products';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { addToast } = useToast();
  const defaultVariant = product.variants[0];
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 0);
    addToast(`${product.name_en} added to cart!`);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
    addToast(wishlisted ? `Removed from wishlist` : `${product.name_en} added to wishlist!`);
  };

  return (
    <Link to={`/product/${product.id}`} className="product-card" id={`product-card-${product.id}`}>
      <div className="product-card-image-wrap">
        <img
          src={getImagePath(defaultVariant.image)}
          alt={product.name_en}
          className="product-card-image"
          loading="lazy"
        />
        <button
          className={`wishlist-btn ${wishlisted ? 'active' : ''}`}
          id={`wishlist-btn-${product.id}`}
          onClick={handleWishlist}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill={wishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
        <span className="product-card-category">{product.category}</span>
      </div>
      <div className="product-card-body">
        <h3 className="product-card-name">{product.name_en}</h3>
        <p className="product-card-name-bn">{product.name_bn}</p>
        <div className="product-card-footer">
          <div className="product-card-price">
            <span className="price-amount">৳{defaultVariant.price}</span>
            <span className="price-unit">/ {defaultVariant.size}{defaultVariant.unit}</span>
          </div>
          <button className="add-to-cart-btn" id={`add-to-cart-${product.id}`} onClick={handleAddToCart}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </button>
        </div>
        {product.variants.length > 1 && (
          <span className="variant-count">{product.variants.length} sizes available</span>
        )}
      </div>
    </Link>
  );
}
