import React from 'react';
import DishCard from '../DishCard';

const DishList = ({ dishes, selectedDishes, onToggleDish }) => {
  return (
    <div className="dish-list">
      {dishes.map(dish => (
        <DishCard
          key={dish.id}
          dish={dish}
          isSelected={selectedDishes.some(d => d.id === dish.id)}
          onToggleSelection={onToggleDish}
        />
      ))}
    </div>
  );
};

export default DishList;