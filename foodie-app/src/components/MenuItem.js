import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/slices/cartSlice';

function MenuItem({ item }) {
  const dispatch = useDispatch();
  const [showPopup, setShowPopup] = useState(false);

  const handleAddToCart = () => {
    dispatch(addToCart(item));
    setShowPopup(true);
    setTimeout(() => {
      setShowPopup(false);
    }, 2000); 
  };

  return (
    <div className="menu-item">
      {item.image && <img src={item.image} alt={item.name} className="menu-item-image" />}
      
      <div className="item-details">
        <h3>{item.name}</h3>
        <p>{item.description}</p>
      </div>

      <div className="item-price-and-button">
        <span>{item.price} €</span>
        <button onClick={handleAddToCart}>Ajouter au panier</button>
      </div>

      {showPopup && (
        <div className="popup">
          <p>{item.name} a été ajouté au panier !</p>
        </div>
      )}
    </div>
  );
}

export default MenuItem;