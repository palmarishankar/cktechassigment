import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import DishListing from './components/DishListing';
import IngredientDetails from './components/IngredientDetails';
import { dishData } from './data/mockData';
import "./App.css"

function App() {
  const [selectedDishes, setSelectedDishes] = useState([]);
  
  const toggleDishSelection = (dish) => {
    setSelectedDishes(prev => {
      const isSelected = prev.find(d => d.id === dish.id);
      if (isSelected) {
        return prev.filter(d => d.id !== dish.id);
      } else {
        return [...prev, dish];
      }
    });
  };

  return (
    <Router>
      <div className="app">
        <Routes>
          <Route 
            path="/" 
            element={
              <DishListing
                dishes={dishData} 
                selectedDishes={selectedDishes}
                onToggleDish={toggleDishSelection}
              />
            } 
          />
          <Route 
            path="/ingredients/:dishId" 
            element={<IngredientDetails dishes={dishData} />} 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;