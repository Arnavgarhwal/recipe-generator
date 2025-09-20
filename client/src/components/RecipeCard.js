import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, Star, Heart, ChefHat } from 'lucide-react';
import YouTubeVideo from './YouTubeVideo';
import './RecipeCard.css';

const RecipeCard = ({ recipe }) => {
  const [isSaved, setIsSaved] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleSaveRecipe = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    try {
      const response = await fetch('/api/user/save-recipe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ recipeId: recipe.id }),
      });

      if (response.ok) {
        setIsSaved(!isSaved);
      }
    } catch (error) {
      console.error('Error saving recipe:', error);
    }
  };

  const handleImageError = () => {
    setImageError(true);
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case 'easy':
        return 'badge-success';
      case 'medium':
        return 'badge-warning';
      case 'hard':
        return 'badge-danger';
      default:
        return 'badge-primary';
    }
  };

  return (
    <motion.div
      className="recipe-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -5 }}
    >
      <Link to={`/recipe/${recipe.id}`} className="recipe-link">
        {/* Recipe Image */}
        <div className="recipe-image-container">
          {!imageError ? (
            <img
              src={recipe.image}
              alt={`Delicious ${recipe.name} dish`}
              className="recipe-image"
              onError={handleImageError}
            />
          ) : (
            <div className="recipe-image-placeholder">
              <ChefHat className="placeholder-icon" />
            </div>
          )}
          
          {/* Save Button */}
          <button
            onClick={handleSaveRecipe}
            className={`save-btn ${isSaved ? 'saved' : ''}`}
            aria-label={isSaved ? 'Remove from saved' : 'Save recipe'}
          >
            <Heart className={isSaved ? 'filled' : ''} />
          </button>

          {/* Difficulty Badge */}
          {recipe.difficulty && (
            <div className={`difficulty-badge ${getDifficultyColor(recipe.difficulty)}`}>
              {recipe.difficulty}
            </div>
          )}
        </div>

        {/* Recipe Content */}
        <div className="recipe-content">
          <h3 className="recipe-title">{recipe.name}</h3>
          
          <p className="recipe-description">
            {recipe.description}
          </p>

          {/* Recipe Meta */}
          <div className="recipe-meta">
            <div className="meta-item">
              <Clock className="meta-icon" />
              <span>
                {recipe.prepTime && recipe.cookTime 
                  ? `${recipe.prepTime} + ${recipe.cookTime}`
                  : recipe.prepTime || recipe.cookTime || '30 min'
                }
              </span>
            </div>
            
            <div className="meta-item">
              <Star className="meta-icon filled" />
              <span>{recipe.rating || '4.5'}</span>
            </div>
          </div>

          {/* Recipe Tags */}
          {recipe.tags && recipe.tags.length > 0 && (
            <div className="recipe-tags">
              {recipe.tags.slice(0, 3).map((tag, index) => (
                <span key={index} className="recipe-tag">
                  {tag}
                </span>
              ))}
              {recipe.tags.length > 3 && (
                <span className="recipe-tag more">
                  +{recipe.tags.length - 3}
                </span>
              )}
            </div>
          )}

          {/* YouTube Video */}
          {recipe.youtubeUrl && (
            <div className="recipe-video">
              <YouTubeVideo youtubeUrl={recipe.youtubeUrl} />
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
};

export default RecipeCard; 