import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Clock, Star, ChefHat, Filter, Plus, X, Users, Sparkles, Heart, Award, Globe } from 'lucide-react';
import toast from 'react-hot-toast';
import RecipeCard from '../components/RecipeCard';
import RecipeGenerator from '../components/RecipeGenerator';
import FilterTags from '../components/FilterTags';
import Pagination from '../components/Pagination';
import './Home.css';

const Home = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedTags, setSelectedTags] = useState([]);
  const [showGenerator, setShowGenerator] = useState(false);

  const searchQuery = searchParams.get('search') || '';

  const dietaryTags = [
    'Vegetarian', 'Vegan', 'Gluten-Free', 'Dairy-Free', 
    'Low-Carb', 'Keto', 'Paleo', 'Quick', 'Healthy'
  ];

  useEffect(() => {
    fetchRecipes();
  }, [searchQuery, selectedTags, currentPage]);

  const fetchRecipes = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: currentPage,
        limit: 12
      });

      if (searchQuery) {
        params.append('search', searchQuery);
      }

      if (selectedTags.length > 0) {
        params.append('tags', selectedTags.join(','));
      }

      const response = await fetch(`/api/recipes?${params}`);
      const data = await response.json();

      setRecipes(data.recipes);
      setTotalPages(data.totalPages);
    } catch (error) {
      console.error('Error fetching recipes:', error);
      toast.error('Failed to load recipes');
    } finally {
      setLoading(false);
    }
  };

  const handleTagToggle = (tag) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearFilters = () => {
    setSelectedTags([]);
    setSearchParams({});
    setCurrentPage(1);
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <motion.div 
            className="hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="hero-title">
              Recipe Genie
            </h1>
            <p className="hero-subtitle">
              Your personal AI-powered recipe assistant
            </p>
            <p className="hero-description">
              Discover delicious recipes, generate new dishes from your available ingredients, 
              and explore culinary creativity with the power of AI.
            </p>
            
            <div className="hero-actions">
              <button 
                onClick={() => setShowGenerator(true)}
                className="btn btn-primary hero-btn"
              >
                <ChefHat />
                Generate Recipe with AI
              </button>
              <button 
                onClick={() => window.location.href = '/surprise-me'}
                className="btn btn-outline hero-btn"
              >
                Surprise Me
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Recipe Generator Modal */}
      {showGenerator && (
        <RecipeGenerator 
          onClose={() => setShowGenerator(false)}
          onRecipesGenerated={(newRecipes) => {
            setRecipes(newRecipes);
            setShowGenerator(false);
            toast.success('Recipes generated successfully!');
          }}
        />
      )}

      {/* Main Content */}
      <section className="main-content">
        <div className="container">
          <div className="content-layout">
            {/* Left Column - Main Content */}
            <div className="main-column">
              {/* Search and Filters */}
              <div className="filters-section">
                <div className="filters-header">
                  <h2>Discover Recipes</h2>
                  <div className="filters-actions">
                    <button 
                      onClick={() => setShowGenerator(true)}
                      className="btn btn-primary"
                    >
                      <Plus />
                      Generate with AI
                    </button>
                    {(searchQuery || selectedTags.length > 0) && (
                      <button 
                        onClick={clearFilters}
                        className="btn btn-secondary"
                      >
                        <X />
                        Clear Filters
                      </button>
                    )}
                  </div>
                </div>

                {/* Filter Tags */}
                <FilterTags 
                  tags={dietaryTags}
                  selectedTags={selectedTags}
                  onTagToggle={handleTagToggle}
                />
              </div>

              {/* Loading State */}
              {loading && (
                <div className="loading-container">
                  <div className="loading-spinner"></div>
                  <p>Loading recipes...</p>
                </div>
              )}

              {/* Recipes Grid */}
              {!loading && recipes.length > 0 && (
                <motion.div 
                  className="recipes-grid"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {recipes.map((recipe) => (
                    <RecipeCard key={recipe.id} recipe={recipe} />
                  ))}
                </motion.div>
              )}

              {/* Empty State */}
              {!loading && recipes.length === 0 && (
                <div className="empty-state">
                  <div className="empty-icon">🍽️</div>
                  <h3>No recipes found</h3>
                  <p>
                    {searchQuery || selectedTags.length > 0 
                      ? 'Try adjusting your search or filters'
                      : 'Start by generating some recipes with AI or exploring our collection'
                    }
                  </p>
                  <button 
                    onClick={() => setShowGenerator(true)}
                    className="btn btn-primary"
                  >
                    Generate Recipes
                  </button>
                </div>
              )}

              {/* Pagination */}
              {!loading && totalPages > 1 && (
                <Pagination 
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              )}
            </div>

            {/* Right Column - About Section */}
            <div className="sidebar-column">
              <motion.div 
                className="about-section"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <div className="about-header">
                  <Sparkles className="about-icon" />
                  <h3>About Recipe Genie</h3>
                </div>
                
                <div className="about-content">
                  <p className="about-description">
                    Your personal AI-powered culinary assistant that transforms ingredients 
                    into extraordinary recipes. Discover, create, and share amazing dishes 
                    with the help of cutting-edge artificial intelligence.
                  </p>

                  <div className="about-features">
                    <div className="feature-item">
                      <ChefHat className="feature-icon" />
                      <div className="feature-content">
                        <h4>AI Recipe Generation</h4>
                        <p>Generate unique recipes from your available ingredients</p>
                      </div>
                    </div>

                    <div className="feature-item">
                      <Users className="feature-icon" />
                      <div className="feature-content">
                        <h4>Chef & Consumer Modes</h4>
                        <p>Professional tools for chefs and simple interface for home cooks</p>
                      </div>
                    </div>

                    <div className="feature-item">
                      <Heart className="feature-icon" />
                      <div className="feature-content">
                        <h4>Personal Collections</h4>
                        <p>Save favorite recipes and create personalized grocery lists</p>
                      </div>
                    </div>

                    <div className="feature-item">
                      <Globe className="feature-icon" />
                      <div className="feature-content">
                        <h4>Global Cuisine</h4>
                        <p>Explore recipes from cuisines around the world</p>
                      </div>
                    </div>
                  </div>

                  <div className="about-stats">
                    <div className="stat-item">
                      <div className="stat-number">1000+</div>
                      <div className="stat-label">Recipes</div>
                    </div>
                    <div className="stat-item">
                      <div className="stat-number">50+</div>
                      <div className="stat-label">Cuisines</div>
                    </div>
                    <div className="stat-item">
                      <div className="stat-number">24/7</div>
                      <div className="stat-label">AI Assistant</div>
                    </div>
                  </div>

                  <div className="about-cta">
                    <button 
                      onClick={() => setShowGenerator(true)}
                      className="btn btn-primary btn-full"
                    >
                      <Sparkles />
                      Try AI Generation
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home; 