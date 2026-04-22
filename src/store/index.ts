import { configureStore } from '@reduxjs/toolkit';
import { productApi } from '../features/products/api/productApi';
import cartReducer from '../features/cart/slices/cartSlice';

export const store = configureStore({
  reducer: {
    [productApi.reducerPath]: productApi.reducer,
    cart: cartReducer,  // Thêm cart reducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;