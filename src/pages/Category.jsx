import { useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';
import { useSearch } from '../context/SearchContext';
import './Category.css';

const Category = () => {
  const { categoryName } = useParams();
  const { searchQuery } = useSearch();
  
  const categoryProducts = products.filter(
    (p) => 
      p.category.toLowerCase() === categoryName?.toLowerCase() &&
      p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const currentCategory = categories.find(
    (c) => c.id.toLowerCase() === categoryName?.toLowerCase()
  );

  return (
    <div className="category-page">
      <div className="container">
        <header className="category-header">
          <h1 className="category-title">
            <span className="text-gradient">{currentCategory?.name || categoryName}</span>
          </h1>
          <p className="category-count">{categoryProducts.length} Products</p>
        </header>

        <div className="category-layout">
          <aside className="category-sidebar glass-panel">
            <h3>Filters</h3>
            
            <div className="filter-group">
              <h4>Price Range</h4>
              <div className="filter-options">
                <label><input type="checkbox" /> Under $50</label>
                <label><input type="checkbox" /> $50 - $100</label>
                <label><input type="checkbox" /> $100 - $200</label>
                <label><input type="checkbox" /> Over $200</label>
              </div>
            </div>

            <div className="filter-group">
              <h4>Rating</h4>
              <div className="filter-options">
                <label><input type="checkbox" /> 4 Stars & Up</label>
                <label><input type="checkbox" /> 3 Stars & Up</label>
              </div>
            </div>
          </aside>

          <div className="category-content">
            <div className="category-controls">
              <select className="sort-select glass-panel">
                <option>Sort by: Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest Arrivals</option>
              </select>
            </div>

            {categoryProducts.length > 0 ? (
              <div className="products-grid">
                {categoryProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="empty-state glass-panel">
                <h2>No products found</h2>
                <p>We couldn't find any products in this category.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Category;
