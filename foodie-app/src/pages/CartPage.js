import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, clearCart } from '../redux/slices/cartSlice';
import { useNavigate } from 'react-router-dom';

function CartPage() {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleRemoveItem = (id) => {
    dispatch(removeFromCart({ id }));
  };

  const handleClearCart = () => {
    dispatch(clearCart());
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
  };

  return (
    <div className="cart-page">
      <h1>Votre panier</h1>
      {cartItems.length === 0 ? (
        <div className="empty-cart-message">
          <p>Votre panier est vide. 😞</p>
          <button onClick={() => navigate('/')}>Retourner aux restaurants</button>
        </div>
      ) : (
        <>
          <div className="cart-items-list">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="item-info">
                  <h3>{item.name}</h3>
                  <p>Prix: {item.price} €</p>
                  <p>Quantité: {item.quantity}</p>
                </div>
                <button onClick={() => handleRemoveItem(item.id)}>Supprimer</button>
              </div>
            ))}
          </div>
          <div className="cart-summary">
            <h2>Total : {calculateTotal()} €</h2>
            <button onClick={handleClearCart} className="clear-cart-button">
              Vider le panier
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default CartPage;