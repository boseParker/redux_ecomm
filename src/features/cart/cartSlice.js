import { createSlice } from '@reduxjs/toolkit';

const savedCart = localStorage.getItem('cart');
const initialState = {
  items: savedCart ? JSON.parse(savedCart) : [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { id, title, price, image, qty = 1 } = action.payload;
      const existing = state.items.find((item) => item.productId === id);

      if (existing) {
        existing.qty += qty;
      } else {
        state.items.push({ productId: id, title, price, image, qty });
      }
      localStorage.setItem('cart', JSON.stringify(state.items));
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((item) => item.productId !== action.payload);
      localStorage.setItem('cart', JSON.stringify(state.items));
    },
    updateQty: (state, action) => {
      const { productId, qty } = action.payload;
      const item = state.items.find((i) => i.productId === productId);
      if (item) {
        item.qty = Math.max(1, qty);
      }
      localStorage.setItem('cart', JSON.stringify(state.items));
    },
    incrementQty: (state, action) => {
      const item = state.items.find((i) => i.productId === action.payload);
      if (item) item.qty += 1;
      localStorage.setItem('cart', JSON.stringify(state.items));
    },
    decrementQty: (state, action) => {
      const item = state.items.find((i) => i.productId === action.payload);
      if (item && item.qty > 1) item.qty -= 1;
      localStorage.setItem('cart', JSON.stringify(state.items));
    },
    clearCart: (state) => {
      state.items = [];
      localStorage.setItem('cart', JSON.stringify(state.items));
    },
  },
});

export const { addToCart, removeFromCart, updateQty, incrementQty, decrementQty, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;

// SELECTORS
export const selectCartItems = (state) => state.cart.items;

export const selectCartCount = (state) =>
  state.cart.items.reduce((total, item) => total + item.qty, 0);

export const selectCartTotal = (state) =>
  state.cart.items.reduce((total, item) => total + item.qty * item.price, 0);
