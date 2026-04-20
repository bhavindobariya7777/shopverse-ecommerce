import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { User, Product } from "../types";

interface ShopverseState {
  userInfo: User | null;
  products: Product[];
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

const initialState: ShopverseState = {
  userInfo: null,
  products: [],
  isAuthenticated: false,
  isLoading: false,
  error: null,
};

export const shopverseSlice = createSlice({
  name: "shopverse",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Product>) => {
      const item = state.products.find(
        (item) => item._id === action.payload._id
      );
      if (item) {
        item.quantity = (item.quantity || 0) + (action.payload.quantity || 1);
      } else {
        state.products.push({ ...action.payload, quantity: action.payload.quantity || 1 });
      }
    },
    increaseQuantity: (state, action: PayloadAction<{ _id: string }>) => {
      const item = state.products.find(
        (item) => item._id === action.payload._id
      );
      if (item) {
        item.quantity = (item.quantity || 0) + 1;
      }
    },
    drecreaseQuantity: (state, action: PayloadAction<{ _id: string }>) => {
      const item = state.products.find(
        (item) => item._id === action.payload._id
      );
      if (item && (item.quantity || 0) > 1) {
        item.quantity = (item.quantity || 0) - 1;
      } else if (item) {
        item.quantity = (item.quantity || 0) - 1;
      }
    },
    deleteItem: (state, action: PayloadAction<string>) => {
      state.products = state.products.filter(
        (item) => item._id !== action.payload
      );
    },
    resetCart: (state) => {
      state.products = [];
    },
    // Authentication Reducers
    addUser: (state, action: PayloadAction<User>) => {
      state.userInfo = action.payload;
      state.isAuthenticated = true;
      state.isLoading = false;
      state.error = null;
    },
    removeUser: (state) => {
      state.userInfo = null;
      state.isAuthenticated = false;
      state.error = null;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.isLoading = false;
    },
    clearError: (state) => {
      state.error = null;
    },
    updateUser: (state, action: PayloadAction<Partial<User>>) => {
      if (state.userInfo) {
        state.userInfo = { ...state.userInfo, ...action.payload };
      }
    },
  },
});

export const {
  addToCart,
  increaseQuantity,
  drecreaseQuantity,
  deleteItem,
  resetCart,
  addUser,
  removeUser,
  setLoading,
  setError,
  clearError,
  updateUser,
} = shopverseSlice.actions;
export default shopverseSlice.reducer;
