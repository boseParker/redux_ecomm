import { createSlice, nanoid } from '@reduxjs/toolkit';

const savedOrders = localStorage.getItem('orders');
const initialState = {
  list: savedOrders ? JSON.parse(savedOrders) : [],
};

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    placeOrder: {
      reducer: (state, action) => {
        state.list.unshift(action.payload);
        localStorage.setItem('orders', JSON.stringify(state.list));
      },
      prepare: ({ items, total, address, paymentMethod }) => ({
        payload: {
          id: nanoid(8),
          items,
          total,
          address,
          paymentMethod,
          date: new Date().toISOString(),
          status: 'Placed',
        },
      }),
    },
  },
});

export const { placeOrder } = ordersSlice.actions;
export default ordersSlice.reducer;

// SELECTORS
export const selectAllOrders = (state) => state.orders.list;
export const selectOrderById = (state, orderId) =>
  state.orders.list.find((o) => o.id === orderId);
