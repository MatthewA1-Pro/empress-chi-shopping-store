import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Search, Menu } from 'lucide-react';
import { useSearch } from '../context/SearchContext';
import './Navbar.css';

const Navbar = () => {
  const { searchQuery, setSearchQuery } = useSearch();
  const navigate = useNavigate();

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    // Optionally navigate to Home when searching from somewhere else so we can see global results, 
    // or just let the current page handle the filtering.
    // The prompt says "Work across ALL pages", which implies if I'm on a category page,
    // searching might filter just that category, or maybe searching globally.
    // Let's not navigate automatically, but let the respective page component handle the search.
  };

  return (
    <nav className="navbar glass-panel">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          NEON<span className="text-gradient">STORE</span>
        </Link>

        <div className="navbar-links">
          <Link to="/category/electronics" className="nav-link">Electronics</Link>
          <Link to="/category/fashion" className="nav-link">Fashion</Link>
          <Link to="/category/sneakers" className="nav-link">Sneakers</Link>
          <Link to="/category/accessories" className="nav-link">Accessories</Link>
          <Link to="/category/gadgets" className="nav-link">Gadgets</Link>
        </div>

        <div className="navbar-actions">
          <div className="search-bar-container">
            <Search size={18} className="search-icon-inside" />
            <input 
              type="text" 
              className="navbar-search-input" 
              placeholder="Search products..." 
              value={searchQuery}
              onChange={handleSearchChange}
            />
          </div>
          <button className="icon-btn" aria-label="Cart">
            <ShoppingCart size={20} />
            <span className="cart-badge">3</span>
          </button>
          <button className="icon-btn menu-btn" aria-label="Menu">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
