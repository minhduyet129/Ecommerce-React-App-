# Redux Documentation - Quản lý Giỏ hàng

## Mục lục
1. [Tổng quan](#tổng-quan)
2. [5 Step bắt buộc để setup Redux](#5-step-bắt-buộc-để-setup-redux)
3. [Giải thích chi tiết từng file](#giải-thích-chi-tiết-từng-file)
4. [Cách sử dụng trong Component](#cách-sử-dụng-trong-component)
5. [Luồng hoạt động của Redux](#luồng-hoạt-động-của-redux)

---

## Tổng quan

Redux là thư viện quản lý state (trạng thái) toàn cục cho ứng dụng React. Thay vì mỗi component quản lý state riêng, Redux giúp **một nơi duy nhất** (gọi là Store) chứa toàn bộ state, và mọi component đều có thể truy cập.

### Redux cung cấp sẵn những gì?

| Thành phần | Vai trò |
|------------|---------|
| **Store** | Kho lưu trữ state toàn cục (như "database phía client") |
| **Slice** | 1 "bảng" trong store, chứa state + actions + reducers |
| **Provider** | Component bọc app, cung cấp store cho toàn bộ app |
| **useDispatch** | Gọi action để thay đổi state |
| **useSelector** | Đọc state từ store |

---

## 5 Step bắt buộc để setup Redux

### Step 1: Cài đặt thư viện

```bash
npm install @reduxjs/toolkit react-redux
```

### Step 2: Tạo Store (kho chứa state)

**File:** `src/store/index.ts`

```typescript
import { configureStore } from '@reduxjs/toolkit';
import cartReducer from '../features/cart/slices/cartSlice';

export const store = configureStore({
  reducer: {
    cart: cartReducer,  // Đăng ký cart slice vào store
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

- `configureStore` tạo ra 1 store duy nhất
- `reducer` là object chứa tất cả slices
- Store có method `getState()` để đọc state, `dispatch()` để gọi action
- `RootState` và `AppDispatch` là type dùng cho TypeScript

### Step 3: Tạo Slice (state + actions + reducers)

**File:** `src/features/cart/slices/cartSlice.ts`

```typescript
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "../../products/types";

interface CartItem extends Product {
  quantity: number;
}

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Product>) => {
      const existingItem = state.items.find(
        (item) => item.id === action.payload.id
      );
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
    },
    removeFromCart: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    updateQuantity: (
      state,
      action: PayloadAction<{ id: number; quantity: number }>
    ) => {
      const item = state.items.find((item) => item.id === action.payload.id);
      if (item) {
        item.quantity = Math.max(1, action.payload.quantity);
      }
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;

export const selectCartItems = (state: { cart: CartState }) => state.cart.items;
export const selectCartTotal = (state: { cart: CartState }) =>
  state.cart.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
export const selectCartCount = (state: { cart: CartState }) =>
  state.cart.items.reduce((count, item) => count + item.quantity, 0);
```

**Giải thích:**
- `CartState` - định nghĩa shape của state cho giỏ hàng
- `initialState` - giá trị khởi tạo ban đầu
- `reducers` - các hàm xử lý thay đổi state
- `actions` - các hành động được export để component gọi
- `selectors` - các hàm chọn/lọc state

### Step 4: Tạo Custom Hooks

**File:** `src/hooks/redux.ts`

```typescript
import { type TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../store';

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
```

**Tại sao cần wrapper này?**
- `useAppDispatch` - Cung cấp đúng type cho dispatch
- `useAppSelector` - Type-safe selector, tự động infer type từ RootState

### Step 5: Bọc Provider ở main.tsx

**File:** `src/main.tsx`

```typescript
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { store } from './store'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)
```

**Provider làm gì?** Nó "bọc" toàn bộ app, giúp mọi component có thể truy cập store.

---

## Giải thích chi tiết từng file

### File Structure

```
src/
├── store/
│   └── index.ts           # Store configuration
├── features/
│   └── cart/
│       └── slices/
│           └── cartSlice.ts  # Cart slice (state + actions + reducers)
├── hooks/
│   └── redux.ts           # Custom hooks (useAppDispatch, useAppSelector)
├── main.tsx               # Entry point với Provider
└── App.tsx
```

### Cart Slice Structure

```typescript
cartSlice = {
  name: "cart",                    // Prefix cho action types
  state: CartState = {items: []},  // Initial state
  reducers: {
    addToCart,         // Thêm sản phẩm vào giỏ
    removeFromCart,    // Xóa sản phẩm khỏi giỏ
    updateQuantity,    // Cập nhật số lượng
    clearCart          // Xóa tất cả
  }
}
```

---

## Cách sử dụng trong Component

### 1. Đọc state (useAppSelector)

```typescript
import { useAppSelector } from '../../hooks/redux';

// Lấy danh sách items trong giỏ hàng
const cartItems = useAppSelector(selectCartItems);

// Lấy tổng tiền
const cartTotal = useAppSelector(selectCartTotal);

// Lấy số lượng sản phẩm trong giỏ
const cartCount = useAppSelector(selectCartCount);
```

### 2. Gọi action để thay đổi state (useAppDispatch)

```typescript
import { useAppDispatch } from '../../hooks/redux';
import { addToCart, removeFromCart, updateQuantity, clearCart } from '../features/cart/slices/cartSlice';

const dispatch = useAppDispatch();

// Khi user click thêm vào giỏ hàng
dispatch(addToCart(product));

// Khi user xóa khỏi giỏ hàng
dispatch(removeFromCart(productId));

// Khi user cập nhật số lượng
dispatch(updateQuantity({ id: productId, quantity: 3 }));

// Khi user xóa tất cả
dispatch(clearCart());
```

---

## Luồng hoạt động của Redux

```
┌─────────────────────────────────────────────────────────┐
│                         APP                             │
│  ┌─────────────────────────────────────────────────┐   │
│  │  <Provider store={store}>                       │   │
│  │    ┌──────────┐    ┌──────────┐    ┌────────┐  │   │
│  │    │ Component│    │ Component│    │Component│  │   │
│  │    │ A        │    │ B        │    │ C      │  │   │
│  │    │          │    │          │    │        │  │   │
│  │    │ useSelector │  │ useSelector│  │ dispatch │  │   │
│  │    │ (đọc)    │    │ (đọc)    │    │ (ghi)   │  │   │
│  │    └────┬─────┘    └────┬─────┘    └────┬───┘  │   │
│  │         │               │               │      │   │
│  └─────────┴───────────────┴───────────────┴──────┘   │
│                         │                             │
│  ┌──────────────────────▼─────────────────────────┐   │
│  │                    STORE                       │   │
│  │  ┌─────────────────────────────────────────┐   │   │
│  │  │           cartSlice (REDUCER)           │   │   │
│  │  │  State: { items: [...] }                │   │   │
│  │  │  Actions: addToCart, removeFromCart... │   │   │
│  │  └─────────────────────────────────────────┘   │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

### Luồng xử lý khi gọi action

```
User click "Thêm vào giỏ"
  │
  ▼
dispatch(addToCart(product))
  │
  ▼
Redux gọi reducer tương ứng (cartSlice.reducer)
  │
  ▼
Reducer xử lý logic:
  - Tìm product trong items
  - Nếu tồn tại: tăng quantity
  - Nếu không: thêm mới vào items
  │
  ▼
State được cập nhật trong Store
  │
  ▼
useSelector phát hiện state thay đổi
  │
  ▼
Component tự động re-render với state mới
```

---

## Ví dụ thực tế trong Project

### Thêm vào giỏ hàng (ProductCard.tsx)

```typescript
import { useAppDispatch } from '../../hooks/redux';
import { addToCart } from '../cart/slices/cartSlice';

const dispatch = useAppDispatch();

const handleAddToCart = () => {
  dispatch(addToCart(product));
};
```

### Hiển thị giỏ hàng (Header.tsx)

```typescript
import { useAppSelector } from '../../hooks/redux';
import { selectCartCount } from '../features/cart/slices/cartSlice';

const cartCount = useAppSelector(selectCartCount);

// Hiển thị badge số lượng
<span>{cartCount}</span>
```

### Trang giỏ hàng (CartPage.tsx)

```typescript
import { useAppSelector } from '../../hooks/redux';
import { useAppDispatch } from '../../hooks/redux';
import { 
  selectCartItems, 
  selectCartTotal, 
  removeFromCart, 
  updateQuantity, 
  clearCart 
} from '../features/cart/slices/cartSlice';

const cartItems = useAppSelector(selectCartItems);
const cartTotal = useAppSelector(selectCartTotal);
const dispatch = useAppDispatch();

// Xóa sản phẩm
dispatch(removeFromCart(itemId));

// Cập nhật số lượng
dispatch(updateQuantity({ id: itemId, quantity: newQuantity }));

// Xóa tất cả
dispatch(clearCart());
```

---

## Tóm tắt nhanh

| Action | Cú pháp | Mô tả |
|--------|---------|-------|
| **Đọc state** | `useAppSelector(selectCartItems)` | Lấy items trong giỏ |
| **Thêm vào giỏ** | `dispatch(addToCart(product))` | Thêm 1 sản phẩm |
| **Xóa khỏi giỏ** | `dispatch(removeFromCart(id))` | Xóa theo id |
| **Cập nhật số lượng** | `dispatch(updateQuantity({id, quantity}))` | Thay đổi số lượng |
| **Xóa tất cả** | `dispatch(clearCart())` | Xóa toàn bộ giỏ hàng |
