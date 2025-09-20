import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, ChefHat, Loader2, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';
import './RecipeGenerator.css';

const RecipeGenerator = ({ onClose, onRecipesGenerated }) => {
  const [ingredients, setIngredients] = useState(['']);
  const [dietaryPreferences, setDietaryPreferences] = useState([]);
  const [cuisine, setCuisine] = useState('');
  const [loading, setLoading] = useState(false);

  const dietaryOptions = [
    'Vegetarian', 'Vegan', 'Gluten-Free', 'Dairy-Free', 
    'Low-Carb', 'Keto', 'Paleo', 'Nut-Free', 'Halal', 'Kosher'
  ];

  const cuisineOptions = [
    'Italian', 'Mexican', 'Chinese', 'Indian', 'Japanese', 
    'Thai', 'French', 'Mediterranean', 'American', 'Middle Eastern'
  ];

  const addIngredient = () => {
    setIngredients([...ingredients, '']);
  };

  const removeIngredient = (index) => {
    if (ingredients.length > 1) {
      setIngredients(ingredients.filter((_, i) => i !== index));
    }
  };

  const updateIngredient = (index, value) => {
    const newIngredients = [...ingredients];
    newIngredients[index] = value;
    setIngredients(newIngredients);
  };

  const toggleDietaryPreference = (preference) => {
    setDietaryPreferences(prev => 
      prev.includes(preference) 
        ? prev.filter(p => p !== preference)
        : [...prev, preference]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validIngredients = ingredients.filter(ingredient => ingredient.trim());
    
    if (validIngredients.length === 0) {
      toast.error('Please add at least one ingredient');
      return;
    }

    setLoading(true);
    
    try {
      const response = await fetch('/api/generate-recipes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ingredients: validIngredients,
          dietaryPreferences,
          cuisine
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate recipes');
      }

      const data = await response.json();
      
      if (data.recipes && data.recipes.length > 0) {
        onRecipesGenerated(data.recipes);
        toast.success(`Generated ${data.recipes.length} delicious recipes!`);
      } else {
        toast.error('No recipes could be generated with those ingredients');
      }
    } catch (error) {
      console.error('Error generating recipes:', error);
      toast.error('Failed to generate recipes. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div 
        className="modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div 
          className="modal-content"
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="modal-header">
            <div className="modal-title">
              <Sparkles className="title-icon" />
              <h2>AI Recipe Generator</h2>
            </div>
            <button onClick={onClose} className="close-btn">
              <X />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="generator-form">
            {/* Ingredients Section */}
            <div className="form-section">
              <h3>Available Ingredients</h3>
              <p className="section-description">
                List the ingredients you have on hand, and our AI will create delicious recipes for you.
              </p>
              
              <div className="ingredients-list">
                {ingredients.map((ingredient, index) => (
                  <div key={index} className="ingredient-input-group">
                    <input
                      type="text"
                      placeholder="e.g., chicken breast, tomatoes, pasta..."
                      value={ingredient}
                      onChange={(e) => updateIngredient(index, e.target.value)}
                      className="input ingredient-input"
                    />
                    {ingredients.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeIngredient(index)}
                        className="remove-btn"
                      >
                        <X />
                      </button>
                    )}
                  </div>
                ))}
                
                <button
                  type="button"
                  onClick={addIngredient}
                  className="btn btn-secondary add-ingredient-btn"
                >
                  <Plus />
                  Add Ingredient
                </button>
              </div>
            </div>

            {/* Dietary Preferences */}
            <div className="form-section">
              <h3>Dietary Preferences</h3>
              <p className="section-description">
                Select any dietary restrictions or preferences (optional)
              </p>
              
              <div className="preferences-grid">
                {dietaryOptions.map((option) => (
                  <label key={option} className="preference-checkbox">
                    <input
                      type="checkbox"
                      checked={dietaryPreferences.includes(option)}
                      onChange={() => toggleDietaryPreference(option)}
                    />
                    <span className="checkmark"></span>
                    {option}
                  </label>
                ))}
              </div>
            </div>

            {/* Cuisine Preference */}
            <div className="form-section">
              <h3>Cuisine Preference</h3>
              <p className="section-description">
                Choose a preferred cuisine style (optional)
              </p>
              
              <select
                value={cuisine}
                onChange={(e) => setCuisine(e.target.value)}
                className="input cuisine-select"
              >
                <option value="">Any cuisine</option>
                {cuisineOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            {/* Submit Button */}
            <div className="form-actions">
              <button
                type="button"
                onClick={onClose}
                className="btn btn-secondary"
                disabled={loading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary generate-btn"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" />
                    Generating Recipes...
                  </>
                ) : (
                  <>
                    <ChefHat />
                    Generate Recipes
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default RecipeGenerator; 