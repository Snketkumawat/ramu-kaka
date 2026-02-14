import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";
import ordersReducer from "./orderSlice";
import authReducer from "./authSlice";
import { loadFromStorage, saveToStorage } from "./storage";

const preloadedState = {
  cart: loadFromStorage("ramu_cart", (d) => Array.isArray(d.items)),
  orders: loadFromStorage("ramu_orders", (d) => Array.isArray(d.list)),
};

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    orders: ordersReducer,
    auth: authReducer,
  },
  preloadedState,
});

store.subscribe(() => {
  const state = store.getState();

  saveToStorage("ramu_cart", state.cart);
  saveToStorage("ramu_orders", state.orders);
});
export default store;