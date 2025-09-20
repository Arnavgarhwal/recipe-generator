import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Clock, Star, ChefHat, Printer, Heart, ArrowLeft, 
  Timer, Users, Scale, BookOpen, ShoppingCart 
} from 'lucide-react';
import toast from 'react-hot-toast';
import YouTubeVideo from '../components/YouTubeVideo';
import './RecipeDetail.css';

const RecipeDetail = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [servings, setServings] = useState(4);
  const [showTimer, setShowTimer] = useState(false);
  const [timerMinutes, setTimerMinutes] = useState(30);

  useEffect(() => {
    fetchRecipe();
  }, [id]);

  const fetchRecipe = async () => {
    try {
      const response = await fetch(`/api/recipes/${id}`);
      if (!response.ok) {
        throw new Error('Recipe not found');
      }
      const data = await response.json();
      setRecipe(data);
      setServings(data.servings || 4);
    } catch (error) {
      console.error('Error fetching recipe:', error);
      toast.error('Failed to load recipe');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveRecipe = async () => {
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
        toast.success(isSaved ? 'Removed from saved recipes' : 'Recipe saved!');
      }
    } catch (error) {
      console.error('Error saving recipe:', error);
      toast.error('Failed to save recipe');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleAddToGroceryList = async () => {
    try {
      const response = await fetch('/api/user/add-to-grocery-list', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ingredients: recipe.ingredients }),
      });

      if (response.ok) {
        toast.success('Added to grocery list!');
      }
    } catch (error) {
      console.error('Error adding to grocery list:', error);
      toast.error('Failed to add to grocery list');
    }
  };

  const adjustServings = (newServings) => {
    setServings(Math.max(1, newServings));
  };

  const startTimer = () => {
    setShowTimer(true);
    // In a real app, you'd implement an actual timer
    toast.success(`Timer started for ${timerMinutes} minutes`);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading recipe...</p>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="error-container">
        <h2>Recipe not found</h2>
        <p>The recipe you're looking for doesn't exist.</p>
        <Link to="/" className="btn btn-primary">
          <ArrowLeft />
          Back to Home
        </Link>
      </div>
    );
  }

  const totalTime = recipe.prepTime && recipe.cookTime 
    ? `${recipe.prepTime} + ${recipe.cookTime}`
    : recipe.prepTime || recipe.cookTime || '30 min';

  return (
    <div className="recipe-detail">
      <div className="container">
        {/* Back Button */}
        <Link to="/" className="back-btn">
          <ArrowLeft />
          Back to Recipes
        </Link>

        <div className="recipe-detail-content">
          {/* Recipe Header */}
          <motion.div 
            className="recipe-header"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="recipe-image-section">
              {!imageError ? (
                <img
                  src={recipe.image}
                  alt={`Delicious ${recipe.name} dish`}
                  className="recipe-detail-image"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="recipe-image-placeholder">
                  <ChefHat className="placeholder-icon" />
                </div>
              )}
              
              <div className="recipe-actions">
                <button onClick={handleSaveRecipe} className={`action-btn ${isSaved ? 'saved' : ''}`}>
                  <Heart className={isSaved ? 'filled' : ''} />
                  {isSaved ? 'Saved' : 'Save'}
                </button>
                <button onClick={handlePrint} className="action-btn">
                  <Printer />
                  Print
                </button>
                <button onClick={handleAddToGroceryList} className="action-btn">
                  <ShoppingCart />
                  Grocery List
                </button>
              </div>
            </div>

            <div className="recipe-info">
              <h1 className="recipe-title">{recipe.name}</h1>
              <p className="recipe-description">{recipe.description}</p>
              
              <div className="recipe-meta">
                <div className="meta-item">
                  <Clock />
                  <span>{totalTime}</span>
                </div>
                <div className="meta-item">
                  <Star className="filled" />
                  <span>{recipe.rating || '4.5'}</span>
                </div>
                <div className="meta-item">
                  <Users />
                  <span>{servings} servings</span>
                </div>
                {recipe.difficulty && (
                  <div className="meta-item">
                    <ChefHat />
                    <span>{recipe.difficulty}</span>
                  </div>
                )}
              </div>

              {recipe.tags && recipe.tags.length > 0 && (
                <div className="recipe-tags">
                  {recipe.tags.map((tag, index) => (
                    <span key={index} className="recipe-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>

          <div className="recipe-content-grid">
            {/* Ingredients Section */}
            <motion.div 
              className="ingredients-section"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="section-header">
                <h2>Ingredients</h2>
                <div className="servings-control">
                  <button 
                    onClick={() => adjustServings(servings - 1)}
                    disabled={servings <= 1}
                    className="servings-btn"
                  >
                    -
                  </button>
                  <span>{servings} servings</span>
                  <button 
                    onClick={() => adjustServings(servings + 1)}
                    className="servings-btn"
                  >
                    +
                  </button>
                </div>
              </div>
              
              <ul className="ingredients-list">
                {recipe.ingredients.map((ingredient, index) => (
                  <li key={index} className="ingredient-item">
                    <span className="ingredient-text">{ingredient}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Instructions Section */}
            <motion.div 
              className="instructions-section"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="section-header">
                <h2>Instructions</h2>
                <button onClick={startTimer} className="timer-btn">
                  <Timer />
                  Start Timer
                </button>
              </div>
              
              <ol className="instructions-list">
                {recipe.instructions.map((instruction, index) => (
                  <li key={index} className="instruction-item">
                    <span className="step-number">{index + 1}</span>
                    <span className="instruction-text">{instruction}</span>
                  </li>
                ))}
              </ol>
            </motion.div>
          </div>

          {/* YouTube Video Section */}
          {recipe.youtubeUrl && (
            <motion.div 
              className="recipe-video-section"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="section-header">
                <h2>Cooking Video</h2>
                <p className="section-subtitle">Watch how to make this recipe</p>
              </div>
              <YouTubeVideo youtubeUrl={recipe.youtubeUrl} />
            </motion.div>
          )}

          {/* Nutrition and Tips */}
          <motion.div 
            className="recipe-footer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            {recipe.nutrition && (
              <div className="nutrition-section">
                <h3>Nutrition Facts</h3>
                <div className="nutrition-grid">
                  <div className="nutrition-item">
                    <span className="nutrition-label">Calories</span>
                    <span className="nutrition-value">{recipe.nutrition.calories}</span>
                  </div>
                  <div className="nutrition-item">
                    <span className="nutrition-label">Protein</span>
                    <span className="nutrition-value">{recipe.nutrition.protein}</span>
                  </div>
                  <div className="nutrition-item">
                    <span className="nutrition-label">Carbs</span>
                    <span className="nutrition-value">{recipe.nutrition.carbs}</span>
                  </div>
                  <div className="nutrition-item">
                    <span className="nutrition-label">Fat</span>
                    <span className="nutrition-value">{recipe.nutrition.fat}</span>
                  </div>
                </div>
              </div>
            )}

            {recipe.tips && (
              <div className="tips-section">
                <h3>Cooking Tips</h3>
                <p>{recipe.tips}</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail; 