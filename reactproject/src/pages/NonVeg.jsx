import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart, incrementQuantity, decrementQuantity } from '../store';

function NonVeg() {
  const nonVegProducts = useSelector((state) => state.products.nonVeg);
  const cartItems = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const getItemQty = (id) => {
    const item = cartItems.find((item) => item.id === id);
    return item ? item.quantity : 0;
  };

  return (
    <div>
      <h1>Non-Veg Menu</h1>
      <ul>
        {nonVegProducts.map((product) => {
          const qty = getItemQty(product.id);
          return (
            <li key={product.id} style={{ margin: '15px 0' }}>
              <h3>{product.name} - ₹{product.price}</h3>
              <p>Rating: {product.rating} ⭐</p>
              <p>{product.description}</p>
              {qty > 0 ? (
                <div>
                  <button onClick={() => dispatch(decrementQuantity(product.id))}>-</button>
                  <span> {qty} </span>
                  <button onClick={() => dispatch(incrementQuantity(product.id))}>+</button>
                </div>
              ) : (
                <button onClick={() => dispatch(addToCart(product))}>Add to Cart</button>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default NonVeg;