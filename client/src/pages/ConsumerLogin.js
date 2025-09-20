import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, Mail, Lock, Eye, EyeOff, ArrowLeft, LogIn, Volume2 } from 'lucide-react';
import toast from 'react-hot-toast';
import './Login.css';

const ConsumerLogin = () => {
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
      
      // Configure voice settings for a friendly consumer welcome
      utterance.rate = 0.95; // Slightly faster for a casual welcome
      utterance.pitch = 1.0; // Normal pitch for friendliness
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
        console.log('Consumer welcome message started');
        setIsSpeaking(true);
      };
      
      utterance.onend = () => {
        console.log('Consumer welcome message completed');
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
      if (formData.email === 'consumer@recipegenie.com' && formData.password === 'consumer123') {
        // Store consumer authentication state
        localStorage.setItem('userType', 'consumer');
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('userEmail', formData.email);
        
        // Show success toast
        toast.success('Welcome back!');
        
        // Speak the welcome message
        const welcomeMessage = 'Welcome back! Ready to discover amazing recipes and create delicious meals? Let\'s get cooking!';
        speakWelcomeMessage(welcomeMessage);
        
        // Navigate after a short delay to allow speech to start
        setTimeout(() => {
          navigate('/profile');
        }, 500);
      } else {
        toast.error('Invalid consumer credentials');
      }
    } catch (error) {
      console.error('Login error:', error);
      toast.error('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page consumer-login">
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
            <div className="login-icon consumer-icon">
              <Users />
            </div>
            <h1 className="login-title">Consumer Login</h1>
            <p className="login-subtitle">
              Access your personal recipe collection and cooking tools
            </p>
          </div>

          {/* Demo Credentials */}
          <div className="demo-credentials">
            <h3>Demo Credentials:</h3>
            <p><strong>Email:</strong> consumer@recipegenie.com</p>
            <p><strong>Password:</strong> consumer123</p>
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
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="form-input"
                placeholder="your@email.com"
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
              className={`login-btn consumer-login-btn ${loading ? 'loading' : ''} ${isSpeaking ? 'speaking' : ''}`}
              disabled={loading || isSpeaking}
            >
              {loading ? (
                <div className="loading-spinner"></div>
              ) : isSpeaking ? (
                <>
                  <Volume2 className="speaking-icon" />
                  Welcome...
                </>
              ) : (
                <>
                  <LogIn />
                  Login as Consumer
                </>
              )}
            </button>
          </form>

          {/* Additional Options */}
          <div className="login-footer">
            <p className="signup-text">
              Don't have an account? 
              <Link to="/consumer-register" className="signup-link">
                Register as Consumer
              </Link>
            </p>
            <p className="switch-account">
              <Link to="/chef-login" className="switch-link">
                Login as Chef instead
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ConsumerLogin;

