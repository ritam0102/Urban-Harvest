import { createSlice } from "@reduxjs/toolkit";
import { orders as mockOrders } from "../../data/mockData";

const initialState = {
  orders: mockOrders
};

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {}
});

export default ordersSlice.reducer;
