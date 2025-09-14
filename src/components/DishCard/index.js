import React,{useState} from 'react';
import { useNavigate } from 'react-router-dom';
import vegIcon from '../icons/vegIcon.png';
import nonVegIcon from '../icons/nonVegIcon.png';
import './index.css';

const DishCard = ({ dish, isSelected, onToggleSelection }) => {
  const navigate = useNavigate();
  const [read,setRead]=useState(false)
  console.log(read)

  const handleIngredientsClick = () => {
    navigate(`/ingredients/${dish.id}`);
  };

  return (
    <div className={`dish-card ${isSelected ? 'selected' : ''}`}>
      <div className="image-container">
     
      
      <div className="dish-info">
        <div className='title'>
        <h3>{dish.name}</h3>
        {dish.type.toLowerCase() === "veg" ?  <img src={vegIcon} className='veg-icon' alt="vegItem"/> :  <img src={nonVegIcon} className='veg-icon' alt="nonVeg"/> }
        
        
        </div>
        <p className={read ? "des" :"des expand" }>{dish.description}</p>
       <span> <button className='read-btn' onClick={()=>!setRead}>{read ? "" :"ReadMore"}</button></span>
        
      </div>

       <div >
        
      <img src={dish.image} alt={dish.name} className="dish-image"/>
   

         <button
          className={isSelected ? 'remove-btn' : 'add-btn'}
          onClick={() => onToggleSelection(dish)}
        >
          {isSelected ? 'Remove' : 'Add+'}
        </button>
      </div>
       
      </div>
      
     <div className="dish-actions">
       
        
        <button className="ingredients-btn" onClick={handleIngredientsClick}>
          Ingredients
        </button>
      </div>
    </div>
  );
};

export default DishCard;