import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import products from '../../data/products';

export const fetchProducts = createAsyncThunk('products/fetchProducts', async () => {
  await new Promise((resolve) => setTimeout(resolve, 600)); // simulate network delay
  return products;
});

const savedProducts = localStorage.getItem('products');
const initialState = {
  items: savedProducts ? JSON.parse(savedProducts) : [],
  status: savedProducts ? 'succeeded' : 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
        localStorage.setItem('products', JSON.stringify(action.payload));
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export default productsSlice.reducer;

// SELECTORS
export const selectAllProducts = (state) => state.products.items;
export const selectProductsStatus = (state) => state.products.status;
export const selectProductsError = (state) => state.products.error;

export const selectProductById = (state, productId) =>
  state.products.items.find((p) => p.id === productId);
