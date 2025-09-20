import React from 'react';
import './FilterTags.css';

const FilterTags = ({ tags, selectedTags, onTagToggle }) => {
  return (
    <div className="filter-tags">
      <div className="tags-container">
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => onTagToggle(tag)}
            className={`filter-tag ${selectedTags.includes(tag) ? 'active' : ''}`}
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
};

export default FilterTags; 