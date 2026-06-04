import { configureStore, createSlice } from '@reduxjs/toolkit';


const productSlice = createSlice({
  name: 'products',
  initialState: {
    veg: [
      {
        id: 'v1',
        name: 'Paneer Tikka Masala',
        price: 280,
        description: 'Marinated paneer cubes grilled in tandoor and cooked in a rich, creamy tomato gravy.',
        image: '🧀',
        rating: 4.8
      },
      {
        id: 'v2',
        name: 'Veggie Supreme Pizza',
        price: 350,
        description: 'Loaded with fresh bell peppers, onions, tomatoes, sweet corn, mushrooms, and premium mozzarella.',
        image: '🍕',
        rating: 4.7
      },
      {
        id: 'v3',
        name: 'Mushroom Risotto',
        price: 320,
        description: 'Classic creamy Italian rice dish cooked with wild mushrooms, parmesan cheese, and truffle oil.',
        image: '🍄',
        rating: 4.6
      },
      {
        id: 'v4',
        name: 'Avocado Green Salad',
        price: 220,
        description: 'Fresh organic greens, sliced avocado, cucumbers, cherry tomatoes, served with a zesty lemon vinaigrette.',
        image: '🥗',
        rating: 4.5
      },
      {
        id: 'v5',
        name: 'Crispy Spring Rolls',
        price: 180,
        description: 'Golden fried rolls stuffed with crunchy vegetables, served with sweet chili sauce.',
        image: '🌯',
        rating: 4.4
      },
      {
        id: 'v6',
        name: 'Gourmet Veg Burger',
        price: 240,
        description: 'Crispy vegetable patty, cheddar cheese, fresh lettuce, tomatoes, and home-style burger sauce.',
        image: '🍔',
        rating: 4.6
      }
    ],
    nonVeg: [
      {
        id: 'nv1',
        name: 'Butter Chicken',
        price: 360,
        description: 'Tender chicken pieces simmered in a smooth, creamy, spiced tomato and butter gravy.',
        image: '🍗',
        rating: 4.9
      },
      {
        id: 'nv2',
        name: 'Spicy Pepperoni Pizza',
        price: 420,
        description: 'Premium beef pepperoni, loaded mozzarella, and spicy jalapenos on a crusty dough.',
        image: '🍕',
        rating: 4.8
      },
      {
        id: 'nv3',
        name: 'Grilled Salmon Steak',
        price: 480,
        description: 'Perfectly pan-seared salmon fillet served with garlic mashed potatoes and sautéed asparagus.',
        image: '🐟',
        rating: 4.7
      },
      {
        id: 'nv4',
        name: 'Classic Chicken Burger',
        price: 260,
        description: 'Juicy grilled chicken breast, Swiss cheese, caramelized onions, and spicy mayo.',
        image: '🍔',
        rating: 4.5
      },
      {
        id: 'nv5',
        name: 'Crispy Chicken Wings',
        price: 220,
        description: 'Deep-fried jumbo wings tossed in your choice of spicy buffalo or smokey BBQ sauce.',
        image: '🍗',
        rating: 4.6
      },
      {
        id: 'nv6',
        name: 'Gourmet Mutton Biryani',
        price: 450,
        description: 'Fragrant basmati rice layered with tender mutton chunks, aromatic spices, and caramelized onions.',
        image: '🍛',
        rating: 4.9
      }
    ]
  },
  reducers: {}
});



const cartSlice = createSlice({
  name: 'cart',
  initialState: [],
  reducers: {
    addToCart: (state, action) => {
      const existingItem = state.find(item => item.id === action.payload.id);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.push({ ...action.payload, quantity: 1 });
      }
    },
    removeFromCart: (state, action) => {
      return state.filter(item => item.id !== action.payload);
    },
    incrementQuantity: (state, action) => {
      const item = state.find(item => item.id === action.payload);
      if (item) {
        item.quantity += 1;
      }
    },
    decrementQuantity: (state, action) => {
      const item = state.find(item => item.id === action.payload);
      if (item) {
        if (item.quantity > 1) {
          item.quantity -= 1;
        } else {
          return state.filter(item => item.id !== action.payload);
        }
      }
    },
    clearCart: (state) => {
      return [];
    }
  }
});

// Export cart actions
export const {
  addToCart,
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
  clearCart
} = cartSlice.actions;

// 3. STORE CONFIGURATION

const store = configureStore({
  reducer: {
    products: productSlice.reducer,
    cart: cartSlice.reducer
  }
});

export default store;
