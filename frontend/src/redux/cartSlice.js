import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  totalQuantity: 0,
  totalPrice: 0,
  loading: false,
  error: null,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    setCart: (state, action) => {
      state.items = action.payload.items || [];
      state.totalQuantity = action.payload.totalQuantity || 0;
      state.totalPrice = action.payload.totalPrice || 0;
      state.error = null;
    },
    addItem: (state, action) => {
      const product = action.payload;
      const existing = state.items.find(
        (item) => item.productId === product._id
      );
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({
          productId: product._id,
          name: product.name.english,
          price: product.price,
          quantity: 1,
        });
      }
      state.totalQuantity += 1;
      state.totalPrice += product.price;
    },
    updateQuantity: (state, action) => {
      const { productId, quantity } = action.payload;
      const item = state.items.find(
        (i) => String(i.productId) === String(productId)
      );
      if (item) {
        state.totalQuantity += quantity - item.quantity;
        state.totalPrice += (quantity - item.quantity) * item.price;
        item.quantity = quantity;
      }
    },
    removeItem: (state, action) => {
      const productId = action.payload;
      const item = state.items.find(
        (i) => String(i.productId) === String(productId)
      );
      if (item) {
        state.totalQuantity -= item.quantity;
        state.totalPrice -= item.price * item.quantity;
        state.items = state.items.filter(
          (i) => String(i.productId) !== String(productId)
        );
      }
    },

    clearCart: (state) => {
      state.items = [];
      state.totalQuantity = 0;
      state.totalPrice = 0;
      state.error = null;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
});

export const {
  setCart,
  addItem,
  updateQuantity,
  removeItem,
  clearCart,
  setError,
  setLoading,
} = cartSlice.actions;

export default cartSlice.reducer;
