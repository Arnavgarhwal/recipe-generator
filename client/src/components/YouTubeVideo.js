import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, ExternalLink } from 'lucide-react';
import './YouTubeVideo.css';

const YouTubeVideo = ({ youtubeUrl, thumbnail = true, className = '' }) => {
  const [showVideo, setShowVideo] = useState(false);

  // Extract video ID from YouTube URL
  const getVideoId = (url) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const videoId = getVideoId(youtubeUrl);

  if (!videoId) {
    return null;
  }

  const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;

  const handlePlayClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setShowVideo(true);
  };

  const handleExternalLink = (e) => {
    e.preventDefault();
    e.stopPropagation();
    window.open(youtubeUrl, '_blank');
  };

  if (showVideo) {
    return (
      <div className={`youtube-video-container ${className}`}>
        <iframe
          src={embedUrl}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="youtube-iframe"
        />
      </div>
    );
  }

  if (!thumbnail) {
    return (
      <a
        href={youtubeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`youtube-link ${className}`}
        onClick={handleExternalLink}
      >
        <ExternalLink className="youtube-icon" />
        Watch on YouTube
      </a>
    );
  }

  return (
    <div className={`youtube-thumbnail-container ${className}`}>
      <div className="youtube-thumbnail" onClick={handlePlayClick}>
        <img
          src={thumbnailUrl}
          alt="YouTube video thumbnail"
          className="youtube-thumbnail-image"
          onError={(e) => {
            e.target.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
          }}
        />
        <div className="youtube-play-overlay">
          <motion.div
            className="youtube-play-button"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <Play className="play-icon" />
          </motion.div>
        </div>
      </div>
      
      <div className="youtube-actions">
        <button
          onClick={handlePlayClick}
          className="youtube-action-btn play-btn"
        >
          <Play />
          Play Video
        </button>
        <button
          onClick={handleExternalLink}
          className="youtube-action-btn external-btn"
        >
          <ExternalLink />
          Open in YouTube
        </button>
      </div>
    </div>
  );
};

export default YouTubeVideo;



