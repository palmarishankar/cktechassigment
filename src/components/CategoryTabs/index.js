import React from 'react';

const CategoryTabs = ({ selectedCategory, onCategoryChange, categoryCounts }) => {
  const categories = [
    { key: 'STARTER', label: 'Starter' },
    { key: 'MAIN COURSE', label: 'Main Course' },
    { key: 'DESSERT', label: 'Dessert' },
    { key: 'SIDES', label: 'Sides' }
  ];

  return (
    <div className="category-tabs">
      {categories.map(category => (
        <button
          key={category.key}
          className={`tab ${selectedCategory === category.key ? 'active' : ''}`}
          onClick={() => onCategoryChange(category.key)}
        >
          {category.label} ({categoryCounts[category.key] || 0})
        </button>
      ))}
    </div>
  );
};

export default CategoryTabs;