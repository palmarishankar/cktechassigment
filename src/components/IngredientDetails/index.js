import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './index.css'

const mockIngredients = {
  1: [
  { name: 'Chicken', quantity: '500g' },
  { name: 'Basmati Rice', quantity: '2 cups' },
  { name: 'Onions', quantity: '3 large' },
  { name: 'Yogurt', quantity: '1 cup' },
  { name: 'Ginger-Garlic Paste', quantity: '2 tbsp' },
  { name: 'Biryani Masala', quantity: '3 tbsp' },
  { name: 'Green Chilies', quantity: '3-4' },
  { name: 'Mint Leaves', quantity: '1/4 cup' },
  { name: 'Cilantro', quantity: '1/4 cup' },
  { name: 'Ghee', quantity: '4 tbsp' },
  { name: 'Saffron', quantity: 'a pinch' },
  { name: 'Lemon', quantity: '1' }
],

  2: [
  { name: 'Salmon Fillets', quantity: '4 (6 oz each)' },
  { name: 'Olive Oil', quantity: '2 tbsp' },
  { name: 'Lemon Juice', quantity: '2 tbsp' },
  { name: 'Garlic', quantity: '2 cloves, minced' },
  { name: 'Paprika', quantity: '1 tsp' },
  { name: 'Salt', quantity: 'to taste' },
  { name: 'Black Pepper', quantity: 'to taste' },
  { name: 'Fresh Dill', quantity: '1 tbsp, chopped' }
],
  3: [
    { name: 'Paneer', quantity: '200g' },
    { name: 'Onions', quantity: '2 medium' },
    { name: 'Capsicum', quantity: '1 large' },
    { name: 'Spices', quantity: 'as needed' }
  ],
  4:[
  { name: 'Salmon Fillets', quantity: '4 (6 oz each)' },
  { name: 'Olive Oil', quantity: '2 tbsp' },
  { name: 'Lemon Juice', quantity: '2 tbsp' },
  { name: 'Garlic', quantity: '2 cloves, minced' },
  { name: 'Paprika', quantity: '1 tsp' },
  { name: 'Salt', quantity: 'to taste' },
  { name: 'Black Pepper', quantity: 'to taste' },
  { name: 'Fresh Dill', quantity: '1 tbsp, chopped' }
],
  5: [
  { name: 'Ground Beef', quantity: '1 lb (450g)' },
  { name: 'Hamburger Buns', quantity: '4' },
  { name: 'Salt', quantity: '1 tsp' },
  { name: 'Black Pepper', quantity: '1/2 tsp' },
  { name: 'Onion', quantity: '1/4, finely diced' },
  { name: 'Garlic Powder', quantity: '1/2 tsp' },
  { name: 'Worcestershire Sauce', quantity: '1 tbsp' },
  { name: 'Cheese Slices', quantity: '4 (e.g., cheddar)' },
  { name: 'Lettuce', quantity: '4 leaves' },
  { name: 'Tomato', quantity: '1, sliced' },
  { name: 'Condiments', quantity: 'as desired (ketchup, mayo, etc.)' }
],
  6: [
  { "name": "Lamb", "quantity": "1 kg, cubed" },
  { "name": "Onions", "quantity": "2 large, finely sliced" },
  { "name": "Tomatoes", "quantity": "2 medium, pureed" },
  { "name": "Ginger-Garlic Paste", "quantity": "2 tbsp" },
  { "name": "Yogurt", "quantity": "1/2 cup" },
  { "name": "Cumin Seeds", "quantity": "1 tsp" },
  { "name": "Coriander Powder", "quantity": "2 tbsp" },
  { "name": "Turmeric Powder", "quantity": "1 tsp" },
  { "name": "Red Chili Powder", "quantity": "1 tsp (or to taste)" },
  { "name": "Garam Masala", "quantity": "1 tbsp" },
  { "name": "Cooking Oil", "quantity": "4 tbsp" },
  { "name": "Salt", "quantity": "to taste" },
  { "name": "Fresh Cilantro", "quantity": "for garnish" }
],
  7: [
{ "name": "Chicken Wings", "quantity": "2 lbs" },
{ "name": "Baking Powder", "quantity": "1 tbsp" },
{ "name": "Salt", "quantity": "1 tsp" },
{ "name": "Black Pepper", "quantity": "1/2 tsp" },
{ "name": "Garlic Powder", "quantity": "1 tsp" },
{ "name": "Paprika", "quantity": "1 tsp" },
{ "name": "Hot Sauce (e.g., Frank's RedHot)", "quantity": "1/2 cup" },
{ "name": "Unsalted Butter", "quantity": "1/4 cup, melted" }
]


,
  8: [
  { "name": "Beef Steak (e.g., Ribeye, Sirloin)", "quantity": "2 (1.5 inch thick)" },
  { "name": "Olive Oil", "quantity": "2 tbsp" },
  { "name": "Kosher Salt", "quantity": "1 tbsp" },
  { "name": "Black Pepper", "quantity": "2 tsp, freshly cracked" },
  { "name": "Garlic", "quantity": "3 cloves, crushed" },
  { "name": "Butter", "quantity": "3 tbsp" },
  { "name": "Fresh Thyme or Rosemary", "quantity": "2 sprigs" }
],
  9: [
  { "name": "Lamb Shoulder", "quantity": "1 kg, cubed" },
  { "name": "Plain Yogurt", "quantity": "1/2 cup" },
  { "name": "Ginger-Garlic Paste", "quantity": "2 tbsp" },
  { "name": "Onions", "quantity": "2 large, finely chopped" },
  { "name": "Rogan Josh Masala", "quantity": "3 tbsp" },
  { "name": "Kashmiri Red Chili Powder", "quantity": "1 tsp" },
  { "name": "Ground Fennel Powder", "quantity": "1 tsp" },
  { "name": "Garam Masala", "quantity": "1 tsp" },
  { "name": "Tomato Puree", "quantity": "1/2 cup" },
  { "name": "Mustard Oil or Ghee", "quantity": "1/4 cup" },
  { "name": "Bay Leaves", "quantity": "2" },
  { "name": "Green Cardamom Pods", "quantity": "4" },
  { "name": "Cinnamon Stick", "quantity": "1 inch" },
  { "name": "Salt", "quantity": "to taste" },
  { "name": "Hot Water", "quantity": "2 cups" },
  { "name": "Dried Fenugreek Leaves (Kasuri Methi)", "quantity": "1 tbsp, crushed" }
],
  10: [
  { "name": "Chicken Thighs", "quantity": "500g, boneless, cubed" },
  { "name": "Plain Yogurt", "quantity": "1/2 cup" },
  { "name": "Lemon Juice", "quantity": "1 tbsp" },
  { "name": "Ginger-Garlic Paste", "quantity": "1 tbsp" },
  { "name": "Garam Masala", "quantity": "1 tsp" },
  { "name": "Kashmiri Red Chili Powder", "quantity": "1 tsp" },
  { "name": "Turmeric", "quantity": "1/2 tsp" },
  { "name": "Butter", "quantity": "4 tbsp" },
  { "name": "Onion", "quantity": "1 large, pureed" },
  { "name": "Tomato Puree", "quantity": "1 cup" },
  { "name": "Cashew Nuts", "quantity": "15, soaked & pasted" },
  { "name": "Heavy Cream", "quantity": "1/4 cup" },
  { "name": "Honey or Sugar", "quantity": "1 tsp" },
  { "name": "Kasuri Methi (Dried Fenugreek Leaves)", "quantity": "1 tsp, crushed" },
  { "name": "Salt", "quantity": "to taste" }
],
  11: [
{ "name": "Chicken Breast", "quantity": "500g, cubed" },
{ "name": "Plain Yogurt", "quantity": "1/2 cup" },
{ "name": "Lemon Juice", "quantity": "2 tbsp" },
{ "name": "Tikka Masala Paste", "quantity": "3 tbsp" },
{ "name": "Ginger-Garlic Paste", "quantity": "1 tbsp" },
{ "name": "Heavy Cream", "quantity": "1/2 cup" },
{ "name": "Tomato Puree", "quantity": "1 cup" },
{ "name": "Onion", "quantity": "1 large, finely chopped" },
{ "name": "Butter or Ghee", "quantity": "2 tbsp" },
{ "name": "Garam Masala", "quantity": "1 tsp" },
{ "name": "Ground Cumin", "quantity": "1 tsp" },
{ "name": "Paprika", "quantity": "1 tsp" },
{ "name": "Sugar", "quantity": "1 tsp" },
{ "name": "Salt", "quantity": "to taste" },
{ "name": "Fresh Cilantro", "quantity": "2 tbsp, chopped (for garnish)" }
]

,
  12: [
  { "name": "Sushi Rice", "quantity": "2 cups, cooked" },
  { "name": "Nori Sheets", "quantity": "5-6 sheets" },
  { "name": "Fresh Salmon", "quantity": "200g, sashimi-grade" },
  { "name": "Fresh Tuna", "quantity": "200g, sashimi-grade" },
  { "name": "Avocado", "quantity": "1, sliced" },
  { "name": "Cucumber", "quantity": "1, julienned" },
  { "name": "Cream Cheese", "quantity": "100g, sliced" },
  { "name": "Rice Vinegar", "quantity": "3 tbsp" },
  { "name": "Sugar", "quantity": "1 tbsp" },
  { "name": "Salt", "quantity": "1 tsp" },
  { "name": "Soy Sauce", "quantity": "for serving" },
  { "name": "Pickled Ginger", "quantity": "for serving" },
  { "name": "Wasabi", "quantity": "for serving" }
],
  13: [
  { "name": "Pizza Dough", "quantity": "1 lb (store-bought or homemade)" },
  { "name": "Pepperoni", "quantity": "6 oz, sliced" },
  { "name": "Pizza Sauce", "quantity": "1/2 cup" },
  { "name": "Low-Moisture Mozzarella Cheese", "quantity": "2 cups, shredded" },
  { "name": "Olive Oil", "quantity": "1 tbsp" },
  { "name": "Grated Parmesan Cheese", "quantity": "2 tbsp" },
  { "name": "Dried Oregano", "quantity": "1/2 tsp" },
  { "name": "Red Pepper Flakes", "quantity": "to taste (optional)" }
],
  14: [
    { name: 'Paneer', quantity: '200g' },
    { name: 'Onions', quantity: '2 medium' },
    { name: 'Capsicum', quantity: '1 large' },
    { name: 'Spices', quantity: 'as needed' }
  ],
  15: [
  { "name": "Pork Belly", "quantity": "1.5 kg, skin-on" },
  { "name": "Coarse Sea Salt", "quantity": "2 tbsp" },
  { "name": "Black Peppercorns", "quantity": "1 tbsp, crushed" },
  { "name": "Garlic", "quantity": "5 cloves, crushed" },
  { "name": "Fresh Thyme", "quantity": "5 sprigs" },
  { "name": "Olive Oil", "quantity": "1 tbsp" }
],
  16: [
    { name: 'Paneer', quantity: '200g' },
    { name: 'Onions', quantity: '2 medium' },
    { name: 'Capsicum', quantity: '1 large' },
    { name: 'Spices', quantity: 'as needed' }
  ],
  17: [
    { name: 'Paneer', quantity: '200g' },
    { name: 'Onions', quantity: '2 medium' },
    { name: 'Capsicum', quantity: '1 large' },
    { name: 'Spices', quantity: 'as needed' }
  ],
  18: [
  { "name": "Chicken", "quantity": "1 whole (cut into pieces)" },
  { "name": "Plain Yogurt", "quantity": "1 cup" },
  { "name": "Lemon Juice", "quantity": "2 tbsp" },
  { "name": "Ginger-Garlic Paste", "quantity": "1 tbsp" },
  { "name": "Tandoori Masala", "quantity": "2 tbsp" },
  { "name": "Red Chili Powder", "quantity": "1 tsp" },
  { "name": "Turmeric Powder", "quantity": "1/2 tsp" },
  { "name": "Garam Masala", "quantity": "1 tsp" },
  { "name": "Salt", "quantity": "to taste" },
  { "name": "Mustard Oil", "quantity": "2 tbsp" },
  { "name": "Chat Masala", "quantity": "1 tsp (optional)" },
  { "name": "Food Color (red/orange)", "quantity": "a pinch (optional)" }
],
  19: [
    { name: 'Paneer', quantity: '200g' },
    { name: 'Onions', quantity: '2 medium' },
    { name: 'Capsicum', quantity: '1 large' },
    { name: 'Spices', quantity: 'as needed' }
  ],
  20: [
    { name: 'Paneer', quantity: '200g' },
    { name: 'Onions', quantity: '2 medium' },
    { name: 'Capsicum', quantity: '1 large' },
    { name: 'Spices', quantity: 'as needed' }
  ],
};

const IngredientDetail = ({ dishes }) => {
  const { dishId } = useParams();
  const navigate = useNavigate();
  
  const dish = dishes.find(d => d.id === parseInt(dishId));
  const ingredients = mockIngredients[dishId] || [];

  if (!dish) {
    return <div>Dish not found</div>;
  }

  return (
    <div className="ingredient-detail">
      <button className="back-btn" onClick={() => navigate(-1)}>
        &larr; Ingredients
      </button>
      
      <h2>{dish.name}</h2>
      <p>{dish.description}</p>
      
      <div className="ingredients-list">
        <h3>Ingredients:</h3>
        <ul>
          {ingredients.map((ingredient, index) => (
            <li key={index}>
              {ingredient.name}: {ingredient.quantity}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default IngredientDetail;