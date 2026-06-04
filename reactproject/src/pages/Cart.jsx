import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { 
  incrementQuantity, 
  decrementQuantity, 
  removeFromCart, 
  clearCart 
} from '../store';

function Cart() {
  const cartItems = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    alert("🎉 Order placed successfully! Thank you for ordering from GourmetBite.");
    dispatch(clearCart());
  };

  if (cartItems.length === 0) {
    return (
      <div>
        <h2>Your Cart is Empty</h2>
        <p>Browse our menus and add some items to your cart!</p>
        <Link to="/veg">Browse Veg Menu</Link> |{' '}
        <Link to="/nonveg">Browse Non-Veg Menu</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>Shopping Cart</h1>
      <button onClick={() => dispatch(clearCart())}>Clear Cart</button>
      
      <ul>
        {cartItems.map((item) => (
          <li key={item.id} style={{ margin: '15px 0' }}>
            <h3>{item.name}</h3>
            <p>Price: ₹{item.price} each</p>
            <div>
              Quantity: 
              <button onClick={() => dispatch(decrementQuantity(item.id))}>-</button>
              <span> {item.quantity} </span>
              <button onClick={() => dispatch(incrementQuantity(item.id))}>+</button>
            </div>
            <p>Subtotal: ₹{item.price * item.quantity}</p>
            <button onClick={() => dispatch(removeFromCart(item.id))}>Remove Item</button>
          </li>
        ))}
      </ul>

      <hr />
      
      <div>
        <h2>Order Summary</h2>
        <p>Total Items Price: ₹{subtotal}</p>
        <button onClick={handleCheckout}>Place Order</button>
      </div>
    </div>
  );
}

export default Cart;
