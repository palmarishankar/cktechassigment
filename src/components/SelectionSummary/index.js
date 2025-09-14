import React from 'react';
import "./index.css"

const SelectionSummary = ({ categoryCounts, totalSelected }) => {
  return (
    <div className="selection-summary">
      <div className="category-breakdown">
        <h3>Total Dish Selected {totalSelected}:</h3>
        <p>Starter: {categoryCounts.STARTER}</p>
        <p>Main Course: {categoryCounts['MAIN COURSE']}</p>
        <p>Dessert: {categoryCounts.DESSERT}</p>
        <p>Sides: {categoryCounts.SIDES}</p>
      </div>
      
      <div className="total-summary">
       
        <button className="continue-btn">Continue</button>
      </div>
    </div>
  );
};

export default SelectionSummary;