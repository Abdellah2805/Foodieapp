import React from 'react';
import { Link } from 'react-router-dom';

function RestaurantCard({ restaurant }) {
  return (
    <div className="restaurant-card">
      <Link to={`/restaurant/${restaurant.id}`}>
        <img src={restaurant.image} alt={restaurant.name} />
        <h2>{restaurant.name}</h2>
        <p>{restaurant.cuisine}</p>
      </Link>
    </div>
  );
}

export default RestaurantCard;