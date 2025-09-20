import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChefHat, Mail, Lock, Eye, EyeOff, ArrowLeft, LogIn, Volume2 } from 'lucide-react';
import toast from 'react-hot-toast';
import './Login.css';

const ChefLogin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const speakWelcomeMessage = (message) => {
    if ('speechSynthesis' in window) {
      // Cancel any ongoing speech
      window.speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(message);
      
      // Configure voice settings for a professional chef welcome
      utterance.rate = 0.9; // Slightly slower for a warm welcome
      utterance.pitch = 1.1; // Slightly higher pitch for friendliness
      utterance.volume = 0.8; // Good volume level
      
      // Try to use a pleasant voice if available
      const voices = window.speechSynthesis.getVoices();
      const preferredVoice = voices.find(voice => 
        voice.name.includes('Google') || 
        voice.name.includes('Microsoft') ||
        voice.lang.startsWith('en')
      );
      
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }
      
      // Play the welcome message
      window.speechSynthesis.speak(utterance);
      
      // Optional: Log when speech starts and ends
      utterance.onstart = () => {
        console.log('Chef welcome message started');
        setIsSpeaking(true);
      };
      
      utterance.onend = () => {
        console.log('Chef welcome message completed');
        setIsSpeaking(false);
      };
      
      utterance.onerror = (event) => {
        console.log('Speech synthesis error:', event.error);
        setIsSpeaking(false);
      };
    } else {
      console.log('Speech synthesis not supported in this browser');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Validate credentials (in real app, this would be an API call)
      if (formData.email === 'chef@recipegenie.com' && formData.password === 'chef123') {
        // Store chef authentication state
        localStorage.setItem('userType', 'chef');
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('userEmail', formData.email);
        
        // Show success toast
        toast.success('Welcome back, Chef!');
        
        // Speak the welcome message
        const welcomeMessage = 'Welcome back, Chef! Your professional kitchen awaits. Let\'s create some culinary magic together.';
        speakWelcomeMessage(welcomeMessage);
        
        // Navigate after a short delay to allow speech to start
        setTimeout(() => {
          navigate('/profile');
        }, 500);
      } else {
        toast.error('Invalid chef credentials');
      }
    } catch (error) {
      console.error('Login error:', error);
      toast.error('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page chef-login">
      <div className="login-container">
        {/* Back Button */}
        <Link to="/login-options" className="back-btn">
          <ArrowLeft />
          Back to Options
        </Link>

        {/* Login Form */}
        <motion.div 
          className="login-form-container"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="login-header">
            <div className="login-icon chef-icon">
              <ChefHat />
            </div>
            <h1 className="login-title">Chef Login</h1>
            <p className="login-subtitle">
              Access your professional chef dashboard and manage your culinary creations
            </p>
          </div>

          {/* Demo Credentials */}
          <div className="demo-credentials">
            <h3>Demo Credentials:</h3>
            <p><strong>Email:</strong> chef@recipegenie.com</p>
            <p><strong>Password:</strong> chef123</p>
            <div className="voice-feature">
              <Volume2 className="voice-icon" />
              <span>Voice welcome enabled</span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="email" className="form-label">
                <Mail className="label-icon" />
                Professional Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="form-input"
                placeholder="chef@restaurant.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label">
                <Lock className="label-icon" />
                Password
              </label>
              <div className="password-input-container">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff /> : <Eye />}
                </button>
              </div>
            </div>

            <div className="form-options">
              <label className="checkbox-label">
                <input type="checkbox" />
                <span className="checkmark"></span>
                Remember me
              </label>
              <Link to="/forgot-password" className="forgot-password">
                Forgot Password?
              </Link>
            </div>

            <button 
              type="submit" 
              className={`login-btn chef-login-btn ${loading ? 'loading' : ''} ${isSpeaking ? 'speaking' : ''}`}
              disabled={loading || isSpeaking}
            >
              {loading ? (
                <div className="loading-spinner"></div>
              ) : isSpeaking ? (
                <>
                  <Volume2 className="speaking-icon" />
                  Welcome Chef...
                </>
              ) : (
                <>
                  <LogIn />
                  Login as Chef
                </>
              )}
            </button>
          </form>

          {/* Additional Options */}
          <div className="login-footer">
            <p className="signup-text">
              Don't have a chef account? 
              <Link to="/chef-register" className="signup-link">
                Register as Chef
              </Link>
            </p>
            <p className="switch-account">
              <Link to="/consumer-login" className="switch-link">
                Login as Consumer instead
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ChefLogin;

