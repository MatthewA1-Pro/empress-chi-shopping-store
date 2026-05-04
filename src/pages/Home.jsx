import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';
import { useSearch } from '../context/SearchContext';
import './Home.css';

const Home = () => {
  const { searchQuery } = useSearch();
  const trendingProducts = products.slice(0, 4);

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (searchQuery) {
    return (
      <div className="home-page">
        <div className="container" style={{ paddingTop: '40px' }}>
          <h2 className="section-title">
            Search Results for "<span className="text-gradient">{searchQuery}</span>"
          </h2>
          {filteredProducts.length > 0 ? (
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="empty-state glass-panel" style={{ marginTop: '40px' }}>
              <h2>No products found</h2>
              <p>Try adjusting your search terms.</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-glow hero-glow-1"></div>
        <div className="hero-glow hero-glow-2"></div>
        <div className="container hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              SHOP THE <br />
              <span className="text-gradient">FUTURE</span>
            </h1>
            <p className="hero-subtitle">
              Discover the latest cyber-wear, gadgets, and tech apparel. 
              Elevate your style with our neon-infused collection.
            </p>
            <div className="hero-actions">
              <Link to="/category/electronics">
                <button className="neon-btn">Shop Now</button>
              </Link>
              <Link to="/category/fashion">
                <button className="neon-btn purple">Explore Fashion</button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="section categories-section">
        <div className="container">
          <h2 className="section-title">Explore Categories</h2>
          <div className="categories-grid">
            {categories.map((cat) => (
              <Link to={`/category/${cat.id}`} key={cat.id} className={`category-card glass-panel ${cat.color}`}>
                <div className="category-content">
                  <h3>{cat.name}</h3>
                  <span className="shop-link">Shop Now &rarr;</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Section */}
      <section className="section trending-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Trending Now</h2>
            <Link to="/category/sneakers" className="view-all-link">View All</Link>
          </div>
          <div className="products-grid">
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
      
      {/* Newsletter Section */}
      <section className="section newsletter-section">
        <div className="container">
          <div className="newsletter-card glass-panel">
            <h2>JOIN THE GRID</h2>
            <p>Subscribe to our newsletter for exclusive drops and cyber deals.</p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Enter your email" className="newsletter-input" />
              <button type="submit" className="neon-btn pink">Subscribe</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
