import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card glass-panel">
      <Link to={`/product/${product.id}`} className="product-image-link">
        <div className="product-image-wrapper">
          <img src={product.image} alt={product.name} className="product-image" loading="lazy" />
          <div className="product-overlay">
            <span className="quick-view">Quick View</span>
          </div>
        </div>
      </Link>
      
      <div className="product-info">
        <div className="product-category">{product.category}</div>
        <Link to={`/product/${product.id}`}>
          <h3 className="product-name">{product.name}</h3>
        </Link>
        
        <div className="product-rating">
          <Star size={14} className="star-icon" fill="currentColor" />
          <span>{product.rating}</span>
        </div>
        
        <div className="product-footer">
          <div className="product-price">${product.price.toFixed(2)}</div>
          <button className="add-to-cart-btn" aria-label="Add to cart">
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
