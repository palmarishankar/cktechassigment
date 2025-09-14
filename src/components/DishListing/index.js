import React, { useState, useMemo } from 'react';
import CategoryTabs from '../CategoryTabs';
import SearchBar from '../SearchBar';
import Filters from '../Filters';
import DishList from '../DishList';
import SelectionSummary from '../SelectionSummary';

const DishListing = ({ dishes, selectedDishes, onToggleDish }) => {
  const [selectedCategory, setSelectedCategory] = useState('MAIN COURSE');
  const [searchQuery, setSearchQuery] = useState('');
  const [vegFilter, setVegFilter] = useState('ALL');

  const filteredDishes = useMemo(() => {
    return dishes.filter(dish => {
      const matchesCategory = dish.mealType === selectedCategory;
      const matchesSearch = dish.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesVegFilter = 
        vegFilter === 'ALL' || 
        (vegFilter === 'VEG' && dish.type.toLowerCase() === 'veg') || 
        (vegFilter === 'NONVEG' && dish.type === 'nonVeg');
      
      return matchesCategory && matchesSearch && matchesVegFilter;
    });
  }, [dishes, selectedCategory, searchQuery, vegFilter]);

  const categoryCounts = useMemo(() => {
    const counts = {
      'STARTER': 0,
      'MAIN COURSE': 0,
      'DESSERT': 0,
      'SIDES': 0
    };
    
    selectedDishes.forEach(dish => {
      if (counts.hasOwnProperty(dish.mealType)) {
        counts[dish.mealType]++;
      }
    });
    
    return counts;
  }, [selectedDishes]);

  return (
    <div className="dish-listing">
      
      <SearchBar 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      
       <CategoryTabs 
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        categoryCounts={categoryCounts}
      />

      <Filters 
        Filters={Filters}
        onFilterChange={setVegFilter}
      />
      
     
      
      <DishList 
        dishes={filteredDishes}
        selectedDishes={selectedDishes}
        onToggleDish={onToggleDish}
      />
      
      <SelectionSummary 
        categoryCounts={categoryCounts}
        totalSelected={selectedDishes.length}
      />
    </div>
  );
};

export default DishListing;