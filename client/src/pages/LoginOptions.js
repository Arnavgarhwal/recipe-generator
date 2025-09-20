import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChefHat, Users, ArrowRight } from 'lucide-react';
import './LoginOptions.css';

const LoginOptions = () => {
  return (
    <div className="login-options">
      <div className="container">
        {/* Header Section */}
        <motion.div 
          className="login-header"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="login-title">Welcome to Recipe Genie</h1>
          <p className="login-subtitle">Choose your account type to get started</p>
        </motion.div>

        {/* Login Options */}
        <motion.div 
          className="login-cards"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* Chef Login Option */}
          <motion.div 
            className="login-card chef-card"
            whileHover={{ y: -10, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            <div className="card-icon">
              <ChefHat />
            </div>
            <h2 className="card-title">Chef Login</h2>
            <p className="card-description">
              Access your professional chef dashboard. Create, manage, and share your culinary creations with the world.
            </p>
            <ul className="card-features">
              <li>Upload and manage recipes</li>
              <li>Track recipe performance</li>
              <li>Connect with food enthusiasts</li>
              <li>Professional tools & analytics</li>
            </ul>
            <Link to="/chef-login" className="login-btn chef-btn">
              <span>Login as Chef</span>
              <ArrowRight />
            </Link>
          </motion.div>

          {/* Consumer Login Option */}
          <motion.div 
            className="login-card consumer-card"
            whileHover={{ y: -10, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            <div className="card-icon">
              <Users />
            </div>
            <h2 className="card-title">Consumer Login</h2>
            <p className="card-description">
              Discover amazing recipes, save your favorites, and create personalized grocery lists for your cooking adventures.
            </p>
            <ul className="card-features">
              <li>Browse thousands of recipes</li>
              <li>Save favorite recipes</li>
              <li>Create grocery lists</li>
              <li>Personal recommendations</li>
            </ul>
            <Link to="/consumer-login" className="login-btn consumer-btn">
              <span>Login as Consumer</span>
              <ArrowRight />
            </Link>
          </motion.div>
        </motion.div>

        {/* Footer Info */}
        <motion.div 
          className="login-footer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="footer-text">
            New to Recipe Genie? <Link to="/register" className="register-link">Create an account</Link>
          </p>
          <p className="footer-text">
            <Link to="/" className="back-link">← Back to Home</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginOptions;



