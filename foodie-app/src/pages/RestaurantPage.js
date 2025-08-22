import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import MenuItem from '../components/MenuItem';
import restaurantsData from '../data/restaurants.json';

function RestaurantPage() {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const foundRestaurant = restaurantsData.find(r => r.id === id);
    
    if (foundRestaurant) {
      setRestaurant(foundRestaurant);
      setLoading(false);
    } else {
      setError('Restaurant non trouvé.');
      setLoading(false);
    }
  }, [id]);

  if (loading) {
    return <div>Chargement du restaurant...</div>;
  }

  if (error) {
    return <div>Erreur : {error}</div>;
  }

  if (!restaurant) {
    return <div>Ce restaurant n'existe pas.</div>;
  }

  return (
    <div className="restaurant-page">
      <h1>{restaurant.name}</h1>
      <p>{restaurant.description}</p>
      
      <h2>Notre menu</h2>
      <div className="menu-list">
        {restaurant.menu && restaurant.menu.length > 0 ? (
          restaurant.menu.map(item => (
            <MenuItem key={item.id} item={item} />
          ))
        ) : (
          <p>Désolé, ce restaurant n'a pas de menu pour le moment.</p>
        )}
      </div>
    </div>
  );
}

export default RestaurantPage;