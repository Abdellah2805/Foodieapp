import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Header() {
  const cartItems = useSelector(state => state.cart.items);
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="app-header">
      <nav>
        <Link to="/" className="app-logo">FoodieApp</Link>
        <div className="cart-container">
          <Link to="/cart" className="cart-link">Panier</Link>
          {totalItems > 0 && <span className="cart-item-count">{totalItems}</span>}
        </div>
      </nav>
    </header>
  );
}

export default Header;