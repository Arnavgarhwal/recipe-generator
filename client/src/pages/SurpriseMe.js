import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, RefreshCw, ChefHat, Users, Heart, Globe } from 'lucide-react';
import toast from 'react-hot-toast';
import RecipeCard from '../components/RecipeCard';
import FilterTags from '../components/FilterTags';
import './SurpriseMe.css';

const SurpriseMe = () => {
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selectedPreferences, setSelectedPreferences] = useState([]);

  const dietaryOptions = [
    'Vegetarian', 'Vegan', 'Gluten-Free', 'Dairy-Free', 
    'Low-Carb', 'Keto', 'Paleo', 'Quick', 'Healthy'
  ];

  useEffect(() => {
    getRandomRecipe();
  }, [selectedPreferences]);

  const getRandomRecipe = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (selectedPreferences.length > 0) {
        params.append('dietaryPreferences', selectedPreferences.join(','));
      }

      const response = await fetch(`/api/surprise-me?${params}`);
      if (!response.ok) {
        throw new Error('Failed to get random recipe');
      }

      const data = await response.json();
      setRecipe(data);
    } catch (error) {
      console.error('Error getting random recipe:', error);
      toast.error('Failed to get random recipe');
    } finally {
      setLoading(false);
    }
  };

  const handlePreferenceToggle = (preference) => {
    setSelectedPreferences(prev => 
      prev.includes(preference) 
        ? prev.filter(p => p !== preference)
        : [...prev, preference]
    );
  };

  const handleRefresh = () => {
    getRandomRecipe();
  };

  return (
    <div className="surprise-me">
      <div className="container">
        {/* Header */}
        <motion.div 
          className="surprise-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="header-content">
            <Sparkles className="header-icon" />
            <h1>Surprise Me!</h1>
            <p>Discover a random recipe that matches your preferences</p>
          </div>
        </motion.div>

        {/* Main Content Layout */}
        <div className="surprise-content-layout">
          {/* Left Column - About Section */}
          <div className="about-sidebar">
            <motion.div 
              className="about-section"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="about-header">
                <Sparkles className="about-icon" />
                <h3>How It Works</h3>
              </div>
              
              <div className="about-content">
                <p className="about-description">
                  Let our AI surprise you with amazing recipes tailored to your dietary preferences. 
                  Discover new flavors and cooking techniques you never knew you'd love!
                </p>

                <div className="about-features">
                  <div className="feature-item">
                    <Sparkles className="feature-icon" />
                    <div className="feature-content">
                      <h4>AI-Powered Selection</h4>
                      <p>Smart algorithm picks the perfect recipe for you</p>
                    </div>
                  </div>

                  <div className="feature-item">
                    <Users className="feature-icon" />
                    <div className="feature-content">
                      <h4>Personalized Preferences</h4>
                      <p>Filter by dietary needs and cooking style</p>
                    </div>
                  </div>

                  <div className="feature-item">
                    <Heart className="feature-icon" />
                    <div className="feature-content">
                      <h4>Save Favorites</h4>
                      <p>Keep track of recipes you love</p>
                    </div>
                  </div>

                  <div className="feature-item">
                    <Globe className="feature-icon" />
                    <div className="feature-content">
                      <h4>Global Cuisines</h4>
                      <p>Explore recipes from around the world</p>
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
                    <div className="stat-number">∞</div>
                    <div className="stat-label">Surprises</div>
                  </div>
                </div>

                <div className="about-cta">
                  <button onClick={handleRefresh} className="btn btn-primary btn-full">
                    <Sparkles />
                    Get Surprised!
                  </button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Main Content */}
          <div className="main-content-column">
            {/* Preferences Filter */}
            <motion.div 
              className="preferences-section"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h2>Dietary Preferences</h2>
              <p>Select your preferences to get personalized surprises</p>
              <FilterTags 
                tags={dietaryOptions}
                selectedTags={selectedPreferences}
                onTagToggle={handlePreferenceToggle}
              />
            </motion.div>

            {/* Recipe Display */}
            <motion.div 
              className="recipe-display"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {loading ? (
                <div className="loading-container">
                  <div className="loading-spinner"></div>
                  <p>Finding your perfect surprise...</p>
                </div>
              ) : recipe ? (
                <div className="surprise-recipe">
                  <div className="recipe-header">
                    <h2>Your Surprise Recipe</h2>
                    <button onClick={handleRefresh} className="btn btn-primary refresh-btn">
                      <RefreshCw />
                      Another Surprise
                    </button>
                  </div>
                  <div className="recipe-card-container">
                    <RecipeCard recipe={recipe} />
                  </div>
                </div>
              ) : (
                <div className="empty-state">
                  <div className="empty-icon">🍽️</div>
                  <h3>No recipes found</h3>
                  <p>Try adjusting your dietary preferences to find more recipes</p>
                  <button onClick={handleRefresh} className="btn btn-primary">
                    <ChefHat />
                    Try Again
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SurpriseMe; 