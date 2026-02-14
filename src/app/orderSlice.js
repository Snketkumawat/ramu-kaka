import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  list: [],
  loading: false,
  error: null,
};

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    placeOrder: {
      reducer(state, action) {
        state.list.unshift(action.payload);
      },
      prepare(order) {
        return {
          payload: {
            orderId: order.orderId || nanoid(),
            ...order,
            status: order.status ?? "IN_PROGRESS",
            orderAt: order.orderAt ?? new Date().toISOString(),
          },
        };
      },
    },

    cancelOrder(state, action) {
      const order = state.list.find((o) => o.orderId === action.payload);

      if (!order) return;

      if (order && order.status === "IN_PROGRESS") {
        order.status = "CANCELLED";
      }
    },
    removeOrder(state, action) {
      state.list = state.list.filter((o) => o.orderId !== action.payload);
    },

    completeOrder(state, action) {
      const order = state.list.find((o) => o.orderId === action.payload);

      if (!order) return;

      if (order) {
        order.status = "COMPLETED";
      }
    },
    clearOrders(state) {
      state.list = [];
    },
  },
});

export const {
  placeOrder,
  cancelOrder,
  completeOrder,
  clearOrders,
  removeOrder,
} = ordersSlice.actions;

export default ordersSlice.reducer;
