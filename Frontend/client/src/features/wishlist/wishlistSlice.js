import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { wishlistAPI } from "../../services/api.js";
import toast from "react-hot-toast";

export const fetchWishlist = createAsyncThunk("wishlist/fetch", async (_, { rejectWithValue }) => {
  try {
    const res = await wishlistAPI.get();
    return res.data.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message);
  }
});

export const toggleWishlist = createAsyncThunk("wishlist/toggle", async (productId, { rejectWithValue }) => {
  try {
    const res = await wishlistAPI.toggle(productId);
    const { added } = res.data.data;
    toast.success(added ? "Added to wishlist" : "Removed from wishlist");
    return res.data.data.wishlist;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message);
  }
});

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: {
    products: [],
    loading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWishlist.fulfilled, (state, action) => {
        state.products = action.payload?.products || [];
      })
      .addCase(toggleWishlist.fulfilled, (state, action) => {
        state.products = action.payload?.products || [];
      });
  },
});

export default wishlistSlice.reducer;