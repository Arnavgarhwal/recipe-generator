import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import RecipeDetail from './pages/RecipeDetail';
import Profile from './pages/Profile';
import SurpriseMe from './pages/SurpriseMe';
import LoginOptions from './pages/LoginOptions';
import ChefLogin from './pages/ChefLogin';
import ConsumerLogin from './pages/ConsumerLogin';
import './App.css';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle('dark-mode');
  };

  return (
    <div className={`App ${darkMode ? 'dark' : ''}`}>
      <Helmet>
        <title>Recipe Genie - AI Recipe Assistant</title>
        <meta name="description" content="Your personal AI-powered recipe assistant" />
      </Helmet>
      
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recipe/:id" element={<RecipeDetail />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/surprise-me" element={<SurpriseMe />} />
          <Route path="/login-options" element={<LoginOptions />} />
          <Route path="/chef-login" element={<ChefLogin />} />
          <Route path="/consumer-login" element={<ConsumerLogin />} />
          <Route path="/login" element={<LoginOptions />} />
        </Routes>
      </main>
    </div>
  );
}

export default App; 