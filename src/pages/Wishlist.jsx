import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { getProductById, getImagePath } from '../data/products';
import './Wishlist.css';

export default function Wishlist() {
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { addToast } = useToast();

  const wishlistProducts = wishlist.map(id => getProductById(id)).filter(Boolean);

  if (wishlistProducts.length === 0) {
    return (
      <div className="wishlist-page">
        <div className="wishlist-inner">
          <div className="wishlist-empty" id="wishlist-empty">
            <span className="empty-icon">💛</span>
            <h2>Your wishlist is empty</h2>
            <p>Save your favorite products here for later.</p>
            <Link to="/shop" className="btn btn-primary" id="browse-products-btn">Browse Products</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <div className="wishlist-inner">
        <h1 className="wishlist-title">My Wishlist</h1>
        <p className="wishlist-count">{wishlistProducts.length} item{wishlistProducts.length !== 1 ? 's' : ''}</p>

        <div className="wishlist-grid" id="wishlist-grid">
          {wishlistProducts.map(product => {
            const variant = product.variants[0];
            return (
              <div key={product.id} className="wishlist-item" id={`wishlist-item-${product.id}`}>
                <Link to={`/product/${product.id}`} className="wishlist-item-image">
                  <img src={getImagePath(variant.image)} alt={product.name_en} />
                </Link>
                <div className="wishlist-item-info">
                  <Link to={`/product/${product.id}`} className="wishlist-item-name">{product.name_en}</Link>
                  <p className="wishlist-item-bn">{product.name_bn}</p>
                  <span className="wishlist-item-price">৳{variant.price} / {variant.size}{variant.unit}</span>
                </div>
                <div className="wishlist-item-actions">
                  <button
                    className="btn btn-primary btn-sm"
                    id={`move-to-cart-${product.id}`}
                    onClick={() => {
                      addToCart(product, 0);
                      toggleWishlist(product.id);
                      addToast(`${product.name_en} moved to cart!`);
                    }}
                  >
                    Move to Cart
                  </button>
                  <button
                    className="btn btn-outline btn-sm"
                    id={`remove-wishlist-${product.id}`}
                    onClick={() => { toggleWishlist(product.id); addToast('Removed from wishlist'); }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
