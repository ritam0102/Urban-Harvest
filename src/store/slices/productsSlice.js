import { createSlice } from "@reduxjs/toolkit";
import { products as mockProducts } from "../../data/mockData";

const initialState = {
  products: mockProducts,
  searchTerm: "",
  filterStatus: "All"
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    addProduct: (state, action) => {
      const nextId = state.products.reduce((maxId, product) => Math.max(maxId, product.id), 0) + 1;
      state.products.unshift({
        ...action.payload,
        id: nextId
      });
    },
    updateProduct: (state, action) => {
      const index = state.products.findIndex(product => product.id === action.payload.id);

      if (index !== -1) {
        state.products[index] = {
          ...state.products[index],
          ...action.payload
        };
      }
    },
    deleteProduct: (state, action) => {
      state.products = state.products.filter(p => p.id !== action.payload);
    },
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    setFilterStatus: (state, action) => {
      state.filterStatus = action.payload;
    }
  }
});

export const { addProduct, updateProduct, deleteProduct, setSearchTerm, setFilterStatus } = productsSlice.actions;

export const filteredProducts = (state) => {
  const { products, searchTerm, filterStatus } = state.products;
  
  return products.filter(product => {
    const normalizedTerm = searchTerm.trim().toLowerCase();
    const searchableText = [
      product.name,
      product.category,
      product.sku,
      product.supplier
    ].join(" ").toLowerCase();
    const matchesSearch = searchableText.includes(normalizedTerm);
    const matchesFilter = 
      filterStatus === "All" || 
      (filterStatus === "Available" && product.stock === "Available") ||
      (filterStatus === "Out of Stock" && product.stock === "Out of Stock");
    
    return matchesSearch && matchesFilter;
  });
};

export default productsSlice.reducer;
