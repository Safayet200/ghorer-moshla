import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import PRODUCTS, { CATEGORIES } from '../data/products';
import './Shop.css';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const initialSearch = searchParams.get('search') || '';

  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [sortBy, setSortBy] = useState('name');

  const filtered = useMemo(() => {
    let result = PRODUCTS;

    if (activeCategory !== 'all') {
      result = result.filter(p => p.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        p =>
          p.name_en.toLowerCase().includes(q) ||
          p.name_bn.includes(q) ||
          p.raw_name.includes(q)
      );
    }

    result = [...result].sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.variants[0].price - b.variants[0].price;
        case 'price-high':
          return b.variants[0].price - a.variants[0].price;
        case 'name':
        default:
          return a.name_en.localeCompare(b.name_en);
      }
    });

    return result;
  }, [activeCategory, searchQuery, sortBy]);

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    const params = new URLSearchParams(searchParams);
    if (catId === 'all') params.delete('category');
    else params.set('category', catId);
    setSearchParams(params, { replace: true });
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    const params = new URLSearchParams(searchParams);
    if (e.target.value) params.set('search', e.target.value);
    else params.delete('search');
    setSearchParams(params, { replace: true });
  };

  return (
    <div className="shop-page">
      <div className="shop-inner">
        <div className="shop-header">
          <div>
            <h1 className="shop-title">Our Products</h1>
            <p className="shop-subtitle">
              {filtered.length} product{filtered.length !== 1 ? 's' : ''} found
            </p>
          </div>
        </div>

        <div className="shop-controls">
          <div className="shop-search">
            <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              className="shop-search-input"
              id="shop-search-input"
              placeholder="Search products..."
              value={searchQuery}
              onChange={handleSearchChange}
            />
            {searchQuery && (
              <button className="search-clear" id="search-clear" onClick={() => { setSearchQuery(''); searchParams.delete('search'); setSearchParams(searchParams); }}>✕</button>
            )}
          </div>

          <select
            className="shop-sort"
            id="shop-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="name">Sort: Name A-Z</option>
            <option value="price-low">Sort: Price Low → High</option>
            <option value="price-high">Sort: Price High → Low</option>
          </select>
        </div>

        <div className="shop-categories" id="category-filters">
          <button
            className={`category-btn ${activeCategory === 'all' ? 'active' : ''}`}
            id="filter-all"
            onClick={() => handleCategoryChange('all')}
          >
            All
          </button>
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              className={`category-btn ${activeCategory === cat.id ? 'active' : ''}`}
              id={`filter-${cat.id}`}
              onClick={() => handleCategoryChange(cat.id)}
            >
              {cat.icon} {cat.name_en}
            </button>
          ))}
        </div>

        {filtered.length > 0 ? (
          <div className="products-grid" id="products-grid">
            {filtered.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="no-results" id="no-results">
            <span className="no-results-icon">🔍</span>
            <h3>No products found</h3>
            <p>Try adjusting your search or filter criteria.</p>
            <button className="btn btn-outline" onClick={() => { setSearchQuery(''); setActiveCategory('all'); setSearchParams({}); }}>
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
