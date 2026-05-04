import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, Star, Shield, Truck, RotateCcw } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import './Product.css';

const Product = () => {
  const { productId } = useParams();
  
  const product = products.find(p => p.id === productId);
  
  if (!product) {
    return (
      <div className="container" style={{ padding: '100px 0', textAlign: 'center' }}>
        <h2>Product not found</h2>
        <Link to="/" className="neon-btn" style={{ marginTop: '20px', display: 'inline-block' }}>Back to Home</Link>
      </div>
    );
  }

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="product-page">
      <div className="container">
        <div className="product-detail-layout">
          {/* Image Gallery */}
          <div className="product-gallery">
            <div className="main-image-container glass-panel">
              <img src={product.image} alt={product.name} className="main-image" />
            </div>
            <div className="thumbnail-list">
              {[1, 2, 3].map((_, index) => (
                <div key={index} className={`thumbnail-item glass-panel ${index === 0 ? 'active' : ''}`}>
                  <img src={product.image} alt={`${product.name} view ${index + 1}`} />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="product-info-detailed">
            <Link to={`/category/${product.category}`} className="category-badge">
              {product.category}
            </Link>
            
            <h1 className="product-title">{product.name}</h1>
            
            <div className="product-meta">
              <div className="rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star 
                    key={star} 
                    size={16} 
                    fill={star <= Math.floor(product.rating) ? "#fadb14" : "none"} 
                    color={star <= Math.floor(product.rating) ? "#fadb14" : "#555"} 
                  />
                ))}
                <span className="rating-text">({product.rating} / 5)</span>
              </div>
              <span className="stock-status">In Stock</span>
            </div>
            
            <div className="product-price-large">${product.price.toFixed(2)}</div>
            
            <p className="product-description">{product.description}</p>
            
            <div className="purchase-actions">
              <div className="quantity-selector">
                <button>-</button>
                <input type="number" defaultValue="1" min="1" />
                <button>+</button>
              </div>
              <button className="neon-btn blue add-to-cart-large">
                <ShoppingCart size={20} style={{ marginRight: '10px' }} />
                Add to Cart
              </button>
            </div>

            <div className="product-features">
              <div className="feature-item">
                <Shield className="feature-icon" size={24} />
                <div>
                  <h4>1 Year Warranty</h4>
                  <p>Cyber-guarantee included.</p>
                </div>
              </div>
              <div className="feature-item">
                <Truck className="feature-icon" size={24} />
                <div>
                  <h4>Hyper-fast Delivery</h4>
                  <p>Ships within 24 hours.</p>
                </div>
              </div>
              <div className="feature-item">
                <RotateCcw className="feature-icon" size={24} />
                <div>
                  <h4>Free Returns</h4>
                  <p>30-day money back.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="related-products-section">
            <h2 className="section-title">You Might Also Like</h2>
            <div className="products-grid">
              {relatedProducts.map(rp => (
                <ProductCard key={rp.id} product={rp} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default Product;
