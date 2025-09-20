import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Heart, ShoppingCart, Plus, Trash2, ChefHat, Users, LogOut, BarChart3, Upload, Settings } from 'lucide-react';
import toast from 'react-hot-toast';
import RecipeCard from '../components/RecipeCard';
import './Profile.css';

const Profile = () => {
  const [savedRecipes, setSavedRecipes] = useState([]);
  const [groceryList, setGroceryList] = useState([]);
  const [newGroceryItem, setNewGroceryItem] = useState('');
  const [activeTab, setActiveTab] = useState('saved');
  const [userType, setUserType] = useState('consumer');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check authentication status
    const authStatus = localStorage.getItem('isAuthenticated');
    const userTypeFromStorage = localStorage.getItem('userType');
    
    if (authStatus === 'true' && userTypeFromStorage) {
      setIsAuthenticated(true);
      setUserType(userTypeFromStorage);
    } else {
      // Redirect to login options if not authenticated
      window.location.href = '/login-options';
      return;
    }

    fetchSavedRecipes();
    fetchGroceryList();
  }, []);

  const fetchSavedRecipes = async () => {
    try {
      const response = await fetch('/api/user/saved-recipes');
      const data = await response.json();
      setSavedRecipes(data.savedRecipes || []);
    } catch (error) {
      console.error('Error fetching saved recipes:', error);
    }
  };

  const fetchGroceryList = async () => {
    try {
      const response = await fetch('/api/user/grocery-list');
      const data = await response.json();
      setGroceryList(data.groceryList || []);
    } catch (error) {
      console.error('Error fetching grocery list:', error);
    }
  };

  const addGroceryItem = (e) => {
    e.preventDefault();
    if (newGroceryItem.trim()) {
      setGroceryList([...groceryList, { id: Date.now(), name: newGroceryItem.trim(), completed: false }]);
      setNewGroceryItem('');
      toast.success('Item added to grocery list');
    }
  };

  const toggleGroceryItem = (id) => {
    setGroceryList(groceryList.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const removeGroceryItem = (id) => {
    setGroceryList(groceryList.filter(item => item.id !== id));
    toast.success('Item removed from grocery list');
  };

  const clearCompletedItems = () => {
    setGroceryList(groceryList.filter(item => !item.completed));
    toast.success('Completed items cleared');
  };

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userType');
    localStorage.removeItem('userEmail');
    toast.success('Logged out successfully');
    window.location.href = '/login-options';
  };

  if (!isAuthenticated) {
    return null; // Will redirect in useEffect
  }

  return (
    <div className="profile">
      <div className="container">
        {/* Profile Header */}
        <motion.div 
          className="profile-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="profile-info">
            <div className={`profile-avatar ${userType === 'chef' ? 'chef-avatar' : 'consumer-avatar'}`}>
              {userType === 'chef' ? <ChefHat /> : <Users />}
            </div>
            <div className="profile-details">
              <h1>
                {userType === 'chef' ? 'Chef Dashboard' : 'My Profile'}
              </h1>
              <p>
                {userType === 'chef' 
                  ? 'Manage your recipes and culinary creations' 
                  : 'Manage your saved recipes and grocery lists'
                }
              </p>
              <div className="user-type-badge">
                {userType === 'chef' ? 'Professional Chef' : 'Food Enthusiast'}
              </div>
            </div>
            <button onClick={handleLogout} className="logout-btn">
              <LogOut />
              Logout
            </button>
          </div>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div 
          className="profile-tabs"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <button 
            onClick={() => setActiveTab('saved')}
            className={`tab-btn ${activeTab === 'saved' ? 'active' : ''}`}
          >
            <Heart />
            {userType === 'chef' ? 'My Recipes' : 'Saved Recipes'} ({savedRecipes.length})
          </button>
          
          {userType === 'consumer' && (
            <button 
              onClick={() => setActiveTab('grocery')}
              className={`tab-btn ${activeTab === 'grocery' ? 'active' : ''}`}
            >
              <ShoppingCart />
              Grocery List ({groceryList.length})
            </button>
          )}
          
          {userType === 'chef' && (
            <>
              <button 
                onClick={() => setActiveTab('analytics')}
                className={`tab-btn ${activeTab === 'analytics' ? 'active' : ''}`}
              >
                <BarChart3 />
                Analytics
              </button>
              <button 
                onClick={() => setActiveTab('upload')}
                className={`tab-btn ${activeTab === 'upload' ? 'active' : ''}`}
              >
                <Upload />
                Upload Recipe
              </button>
              <button 
                onClick={() => setActiveTab('settings')}
                className={`tab-btn ${activeTab === 'settings' ? 'active' : ''}`}
              >
                <Settings />
                Settings
              </button>
            </>
          )}
        </motion.div>

        {/* Tab Content */}
        <motion.div 
          className="tab-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {activeTab === 'saved' ? (
            <div className="saved-recipes">
              <h2>{userType === 'chef' ? 'My Recipe Collection' : 'Saved Recipes'}</h2>
              {savedRecipes.length > 0 ? (
                <div className="recipes-grid">
                  {savedRecipes.map((recipe) => (
                    <RecipeCard key={recipe.id} recipe={recipe} />
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <div className="empty-icon">{userType === 'chef' ? '👨‍🍳' : '❤️'}</div>
                  <h3>
                    {userType === 'chef' 
                      ? 'No recipes uploaded yet' 
                      : 'No saved recipes yet'
                    }
                  </h3>
                  <p>
                    {userType === 'chef' 
                      ? 'Start uploading your culinary creations!' 
                      : 'Start exploring recipes and save your favorites!'
                    }
                  </p>
                  {userType === 'chef' && (
                    <button 
                      onClick={() => setActiveTab('upload')}
                      className="btn btn-primary"
                    >
                      Upload Your First Recipe
                    </button>
                  )}
                </div>
              )}
            </div>
          ) : activeTab === 'analytics' ? (
            <div className="analytics-section">
              <h2>Recipe Analytics</h2>
              <div className="analytics-grid">
                <div className="analytics-card">
                  <h3>Total Views</h3>
                  <div className="analytics-number">12,847</div>
                  <p>+15% from last month</p>
                </div>
                <div className="analytics-card">
                  <h3>Recipe Saves</h3>
                  <div className="analytics-number">2,341</div>
                  <p>+8% from last month</p>
                </div>
                <div className="analytics-card">
                  <h3>Average Rating</h3>
                  <div className="analytics-number">4.7</div>
                  <p>Based on 156 reviews</p>
                </div>
                <div className="analytics-card">
                  <h3>Total Recipes</h3>
                  <div className="analytics-number">24</div>
                  <p>Published recipes</p>
                </div>
              </div>
            </div>
          ) : activeTab === 'upload' ? (
            <div className="upload-section">
              <h2>Upload New Recipe</h2>
              <div className="upload-form">
                <p>Recipe upload functionality coming soon!</p>
                <button className="btn btn-primary" disabled>
                  <Upload />
                  Upload Recipe
                </button>
              </div>
            </div>
          ) : activeTab === 'settings' ? (
            <div className="settings-section">
              <h2>Chef Settings</h2>
              <div className="settings-form">
                <p>Chef settings and profile management coming soon!</p>
                <button className="btn btn-primary" disabled>
                  <Settings />
                  Update Profile
                </button>
              </div>
            </div>
          ) : (
            <div className="grocery-list">
              <h2>Grocery List</h2>
              
              {/* Add Item Form */}
              <form onSubmit={addGroceryItem} className="add-item-form">
                <input
                  type="text"
                  placeholder="Add a new item..."
                  value={newGroceryItem}
                  onChange={(e) => setNewGroceryItem(e.target.value)}
                  className="input"
                />
                <button type="submit" className="btn btn-primary">
                  <Plus />
                  Add
                </button>
              </form>

              {/* Grocery Items */}
              {groceryList.length > 0 ? (
                <div className="grocery-items">
                  {groceryList.map((item) => (
                    <div key={item.id} className={`grocery-item ${item.completed ? 'completed' : ''}`}>
                      <label className="item-checkbox">
                        <input
                          type="checkbox"
                          checked={item.completed}
                          onChange={() => toggleGroceryItem(item.id)}
                        />
                        <span className="checkmark"></span>
                        <span className="item-name">{item.name}</span>
                      </label>
                      <button
                        onClick={() => removeGroceryItem(item.id)}
                        className="remove-item-btn"
                        aria-label="Remove item"
                      >
                        <Trash2 />
                      </button>
                    </div>
                  ))}
                  
                  {groceryList.some(item => item.completed) && (
                    <button onClick={clearCompletedItems} className="btn btn-secondary clear-btn">
                      Clear Completed
                    </button>
                  )}
                </div>
              ) : (
                <div className="empty-state">
                  <div className="empty-icon">🛒</div>
                  <h3>Your grocery list is empty</h3>
                  <p>Add items to your grocery list to get started!</p>
                </div>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Profile; 