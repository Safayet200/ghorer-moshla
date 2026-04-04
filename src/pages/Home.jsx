import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import PRODUCTS, { CATEGORIES } from '../data/products';
import HeroScrollVideo from '../components/HeroScrollVideo';
import './Home.css';

export default function Home() {
  const featured = PRODUCTS.slice(0, 6);

  return (
    <div className="home-page">
      {/* Hero Scroll Video Section */}
      <HeroScrollVideo />

      {/* Categories Section */}
      <section className="section categories-section" id="categories-section">
        <div className="section-inner">
          <h2 className="section-title">Shop by Category</h2>
          <p className="section-subtitle">Find exactly what your kitchen needs</p>
          <div className="categories-grid">
            {CATEGORIES.map(cat => (
              <Link
                to={`/shop?category=${cat.id}`}
                className="category-card"
                key={cat.id}
                id={`category-${cat.id}`}
                style={{ backgroundImage: `url(${cat.image})` }}
              >
                <div className="category-card-overlay"></div>
                <div className="category-card-content">
                  <span className="category-name">{cat.name_en}</span>
                  <span className="category-name-bn">{cat.name_bn}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section featured-section" id="featured-section">
        <div className="section-inner">
          <div className="section-header">
            <div>
              <h2 className="section-title">Featured Products</h2>
              <p className="section-subtitle">Our most loved items</p>
            </div>
            <Link to="/shop" className="btn btn-outline btn-sm" id="view-all-btn">View All</Link>
          </div>
          <div className="products-grid">
            {featured.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="section trust-section" id="trust-section">
        <div className="section-inner">
          <h2 className="section-title">Why Ghorer Moshla?</h2>
          <div className="trust-grid">
            <div className="trust-card">
              <span className="trust-icon">🌾</span>
              <h3>100% Natural</h3>
              <p>No preservatives, no artificial colors. Just pure, natural ingredients from trusted sources.</p>
            </div>
            <div className="trust-card">
              <span className="trust-icon">🏠</span>
              <h3>Homemade Quality</h3>
              <p>Every product is crafted with the same care and attention as homemade preparations.</p>
            </div>
            <div className="trust-card">
              <span className="trust-icon">🚚</span>
              <h3>Fast Delivery</h3>
              <p>Quick delivery across Bangladesh. Your spices reach you fresh and on time.</p>
            </div>
            <div className="trust-card">
              <span className="trust-icon">💯</span>
              <h3>Quality Guaranteed</h3>
              <p>We stand behind every product. Not satisfied? We'll make it right.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner" id="cta-section">
        <div className="cta-inner">
          <h2>Ready to Elevate Your Kitchen?</h2>
          <p>Explore our full range of authentic Bengali spices and essentials.</p>
          <Link to="/shop" className="btn btn-primary btn-lg" id="cta-shop-btn">
            Start Shopping
          </Link>
        </div>
      </section>
    </div>
  );
}
