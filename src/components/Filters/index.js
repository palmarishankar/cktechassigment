import React from 'react';
import './index.css';
import vegIcon from '../icons/vegIcon.png';
import nonVegIcon from '../icons/nonVegIcon.png';
const Filters = ({ vegFilter, onFilterChange }) => {
  return (
    <div className="veg-filter">
      <h2>Main Course Selected </h2>
      
      <button
        className={vegFilter === 'VEG' ? 'active' : ''}
        onClick={() => onFilterChange('VEG')}
      >
        <img src={vegIcon} className='veg-icon' alt="vegItem"/>
      </button>
      <button
        className={vegFilter === 'NONVEG' ? 'active' : ''}
        onClick={() => onFilterChange('NONVEG')}
      >
        <img src={nonVegIcon} className='veg-icon' alt="nonVeg"/>
      </button>
    </div>
  );
};

export default Filters;