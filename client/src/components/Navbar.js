import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, User, Moon, Sun, Menu, X, Sparkles, LogIn } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ darkMode, toggleDarkMode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userType, setUserType] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const authStatus = localStorage.getItem('isAuthenticated');
    const userTypeFromStorage = localStorage.getItem('userType');
    
    if (authStatus === 'true' && userTypeFromStorage) {
      setIsAuthenticated(true);
      setUserType(userTypeFromStorage);
    }
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsMenuOpen(false);
    }
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <Sparkles className="logo-icon" />
          <span>Recipe Genie</span>
        </Link>

        {/* Desktop Search */}
        <form onSubmit={handleSearch} className="navbar-search desktop-only">
          <div className="search-container">
            <Search className="search-icon" />
            <input
              type="text"
              placeholder="Search recipes or ingredients..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
        </form>

        {/* Desktop Navigation */}
        <div className="navbar-nav desktop-only">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/surprise-me" className="nav-link">Surprise Me</Link>
          {isAuthenticated ? (
            <Link to="/profile" className="nav-link">
              <User className="nav-icon" />
              {userType === 'chef' ? 'Chef Dashboard' : 'Profile'}
            </Link>
          ) : (
            <Link to="/login-options" className="nav-link login-link">
              <LogIn className="nav-icon" />
              Login
            </Link>
          )}
          <button onClick={toggleDarkMode} className="theme-toggle">
            {darkMode ? <Sun className="theme-icon" /> : <Moon className="theme-icon" />}
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button onClick={toggleMenu} className="mobile-menu-btn mobile-only">
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="mobile-menu">
          <form onSubmit={handleSearch} className="mobile-search">
            <div className="search-container">
              <Search className="search-icon" />
              <input
                type="text"
                placeholder="Search recipes or ingredients..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </div>
          </form>
          
          <div className="mobile-nav-links">
            <Link to="/" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>
              Home
            </Link>
            <Link to="/surprise-me" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>
              Surprise Me
            </Link>
            {isAuthenticated ? (
              <Link to="/profile" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>
                <User className="nav-icon" />
                {userType === 'chef' ? 'Chef Dashboard' : 'Profile'}
              </Link>
            ) : (
              <Link to="/login-options" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>
                <LogIn className="nav-icon" />
                Login
              </Link>
            )}
            <button onClick={toggleDarkMode} className="mobile-theme-toggle">
              {darkMode ? <Sun className="theme-icon" /> : <Moon className="theme-icon" />}
              {darkMode ? 'Light Mode' : 'Dark Mode'}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar; 