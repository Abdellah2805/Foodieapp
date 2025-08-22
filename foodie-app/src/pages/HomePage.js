import React from 'react';
import { useSelector } from 'react-redux';
import RestaurantCard from '../components/RestaurantCard';


function HomePage() {
  const { items: restaurants, status, error } = useSelector(
    (state) => state.restaurants
  );

  if (status === 'loading') {
    return <div className="loading-message">Chargement des restaurants...</div>;
  }

  if (status === 'failed') {
    return <div className="error-message">Erreur : {error}</div>;
  }

  return (
    <div className="home-page">
      <h1>Tous les restaurants</h1>
      <div className="restaurants-list">
        {restaurants.length > 0 ? (
          restaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))
        ) : (
          <div className="no-data-message">Aucun restaurant trouvé.</div> 
        
        )}
      </div>
    </div>
  );
}

export default HomePage;