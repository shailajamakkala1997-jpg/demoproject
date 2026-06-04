import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Navbar() {
  const cartItems = useSelector((state) => state.cart);
  const totalItemsCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav style={{ padding: '10px 0' }}>
      <Link to="/">Home</Link> |{' '}
      <Link to="/veg">Veg Menu</Link> |{' '}
      <Link to="/nonveg">Non-Veg Menu</Link> |{' '}
      <Link to="/about">About Us</Link> |{' '}
      <Link to="/contact">Contact</Link> |{' '}
      <Link to="/cart">Cart ({totalItemsCount})</Link>
    </nav>
  );
}

export default Navbar;
