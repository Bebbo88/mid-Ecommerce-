import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  addData,
  deleteData,
  getAllData,
  getDatById,
  updateData,
} from "../../Api/fetch";

export const getAllProductsAction = createAsyncThunk(
  "product/getAllProductsAction",
  async () => {
    const res = await getAllData();
    return res.data;
  }
);
export const getProductByIdAction = createAsyncThunk(
  "product/getProductByIdAction",
  async (id) => {
    const res = await getDatById(id);
    return res.data;
  }
);
export const addProductAction = createAsyncThunk(
  "product/addProductAction",
  async (newProd) => {
    const res = await addData(newProd);
    return res.data;
  }
);
export const updateProductAction = createAsyncThunk(
  "product/updateProductAction",
  async ({ id, newProd }) => {
    const res = await updateData(id, newProd);
    return res.data;
  }
);
export const deleteProductAction = createAsyncThunk(
  "product/deleteProductAction",
  async (id) => {
    const res = await deleteData(id);
    return res.data;
  }
);
export const productSlice = createSlice({
  name: "product",
  initialState: {
    list: [],
    current: {},
    isLoading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getAllProductsAction.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(getAllProductsAction.fulfilled, (state, action) => {
      state.isLoading = false;
      state.list = action.payload;
    });
    builder.addCase(getAllProductsAction.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.error.message;
    });

    /////////////////////////////////////////////////////////////////////
    builder.addCase(getProductByIdAction.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(getProductByIdAction.fulfilled, (state, action) => {
      state.isLoading = false;
      state.current = action.payload;
    });
    builder.addCase(getProductByIdAction.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.error.message;
    });

    /////////////////////////////////////////////////////////////////////
    builder.addCase(addProductAction.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(addProductAction.fulfilled, (state, action) => {
      state.isLoading = false;
      state.list.push(action.payload);
    });
    builder.addCase(addProductAction.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.error.message;
    });

    /////////////////////////////////////////////////////////////////////
    builder.addCase(updateProductAction.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(updateProductAction.fulfilled, (state, action) => {
      state.isLoading = false;
      state.current = action.payload;
      state.list = state.list.map((p) =>
        p.id === action.payload.id ? action.payload : p
      );
    });
    builder.addCase(updateProductAction.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.error.message;
    });

    /////////////////////////////////////////////////////////////////////
    builder.addCase(deleteProductAction.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(deleteProductAction.fulfilled, (state, action) => {
      state.isLoading = false;
      state.list = state.list.filter((p) => p.id !== action.payload.id);
    });
    builder.addCase(deleteProductAction.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.error.message;
    });
  },
});

export const productReducer = productSlice.reducer;
