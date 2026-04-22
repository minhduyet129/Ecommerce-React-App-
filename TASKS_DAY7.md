# Ngày 7: Redux Cart

## 🎯 Mục tiêu
Tạo Redux slice để quản lý giỏ hàng (thêm, xóa, cập nhật số lượng).

---

## 📋 Kiến thức cần nắm

### 1. Redux Slice là gì?

**Slice** = Một "phần" của Redux store, chứa:
- `initialState` - Trạng thái ban đầu
- `reducers` - Các hàm xử lý thay đổi state

```typescript
// Cấu trúc Redux Store
store = {
  cart: {                    // cartSlice
    items: []
  },
  [productApi.reducerPath]: // productApi
    productApi.reducer
}
```

---

### 2. PayloadAction là gì?

Khi gọi action (ví dụ: `dispatch(addToCart(product))`), dữ liệu gửi kèm gọi là **payload**.

```typescript
// Khi dispatch
dispatch(addToCart({ id: 1, title: "iPhone", price: 999 }))

// Payload = { id: 1, title: "iPhone", price: 999 }
```

**PayloadAction<T>** = TypeScript type cho payload:
- `PayloadAction<number>` = payload là number
- `PayloadAction<Product>` = payload là Product object

---

### 3. Reducers hoạt động thế nào?

```typescript
reducers: {
  addToCart: (state, action: PayloadAction<Product>) => {
    // state = trạng thái hiện tại (có thể mutate!)
    // action.payload = dữ liệu gửi kèm
    state.items.push(action.payload);
  }
}
```

**Quy tắc quan trọng:**
- Reducer nhận vào `state` hiện tại và `action`
- Có thể mutate trực tiếp `state` (RTK cho phép)
- **KHÔNG** return giá trị mới (mutate in-place)

---

### 4. Selectors là gì?

**Selector** = Hàm lấy data từ state:

```typescript
// Selector đơn giản
const selectCartItems = (state) => state.cart.items;

// Selector tính toán
const selectCartTotal = (state) => 
  state.cart.items.reduce((total, item) => total + item.price, 0);
```

---

## 📋 Các bước thực hiện

### Bước 7.1: Tạo Cart Slice

**File: `src/features/cart/slices/cartSlice.ts`**

```typescript
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Product } from '../../products/types';

// CartItem = Product + quantity
interface CartItem extends Product {
  quantity: number;
}

// Trạng thái ban đầu
interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

// Tạo slice
const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // Thêm sản phẩm vào giỏ
    addToCart: (state, action: PayloadAction<Product>) => {
      // Kiểm tra đã có trong giỏ chưa
      const existingItem = state.items.find(
        (item) => item.id === action.payload.id
      );

      if (existingItem) {
        // Nếu có rồi -> tăng số lượng
        existingItem.quantity += 1;
      } else {
        // Nếu chưa -> thêm mới với quantity = 1
        state.items.push({ ...action.payload, quantity: 1 });
      }
    },

    // Xóa sản phẩm khỏi giỏ
    removeFromCart: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },

    // Cập nhật số lượng
    updateQuantity: (
      state,
      action: PayloadAction<{ id: number; quantity: number }>
    ) => {
      const item = state.items.find(
        (item) => item.id === action.payload.id
      );
      if (item) {
        // Số lượng tối thiểu = 1
        item.quantity = Math.max(1, action.payload.quantity);
      }
    },

    // Xóa tất cả
    clearCart: (state) => {
      state.items = [];
    },
  },
});

// Export actions
export const { addToCart, removeFromCart, updateQuantity, clearCart } =
  cartSlice.actions;

// Export reducer
export default cartSlice.reducer;

// Selectors
export const selectCartItems = (state: { cart: CartState }) => state.cart.items;
export const selectCartTotal = (state: { cart: CartState }) =>
  state.cart.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
export const selectCartCount = (state: { cart: CartState }) =>
  state.cart.items.reduce((count, item) => count + item.quantity, 0);
```

**Giải thích chi tiết:**

| Phần | Giải thích |
|------|-----------|
| `interface CartItem extends Product` | Thừa kế Product, thêm quantity |
| `createSlice()` | Tạo slice |
| `name: 'cart'` | Tên slice, dùng prefix action types |
| `addToCart: (state, action)` | Reducer xử lý thêm |
| `PayloadAction<Product>` | Payload là Product object |
| `.find(item => item.id === ...)` | Tìm item có id tương ứng |
| `.push({ ...payload, quantity: 1 })` | Spread + thêm quantity |
| `.filter()` | Lọc bỏ item cần xóa |
| `Math.max(1, qty)` | Đảm bảo quantity >= 1 |
| `cartSlice.actions` | Export các action creators |

---

### Bước 7.2: Thêm Cart vào Store

**Sửa file: `src/store/index.ts`**

```typescript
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
```

**Giải thích:**
- `cart: cartReducer` = thêm cart slice vào store
- Access state bằng `state.cart.items`

---

### Bước 7.3: Sử dụng Cart trong Header

**Sửa file: `src/components/layout/Header.tsx`**

```typescript
import { Link } from 'react-router-dom';
import { useAppSelector } from '../../hooks/redux';
import { selectCartCount } from '../../features/cart/slices/cartSlice';

export function Header() {
  const cartCount = useAppSelector(selectCartCount);

  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <span className="text-2xl font-bold text-blue-600">Shop</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link to="/" className="text-gray-700 hover:text-blue-600">
              Home
            </Link>
            <Link to="/products" className="text-gray-700 hover:text-blue-600">
              Products
            </Link>
          </nav>

          {/* Cart Icon */}
          <Link to="/cart" className="relative p-2 text-gray-700 hover:text-blue-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 8a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            {/* Hiển thị số lượng nếu > 0 */}
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
```

**Giải thích:**

| Phần | Giải thích |
|------|-----------|
| `useAppSelector(selectCartCount)` | Đọc số lượng từ state |
| `{cartCount > 0 && <Badge />}` | Chỉ hiển thị badge khi có hàng |
| `absolute -top-1 -right-1` | Position badge trên góc icon |

---

## ✅ Checklist sau khi hoàn thành

- [ ] Tạo `src/features/cart/slices/cartSlice.ts`
  - [ ] addToCart action
  - [ ] removeFromCart action
  - [ ] updateQuantity action
  - [ ] clearCart action
  - [ ] Selectors (items, total, count)
- [ ] Thêm cart vào store
- [ ] Header hiển thị cart count

---

## 💡 Test

1. Chạy `npm run dev`
2. Vào http://localhost:5173/products
3. Mở DevTools (F12) → Redux DevTools
4. Gõ thêm `console.log` tạm để test

---

## 📚 Kiến thức học được

| Khái niệm | Giải thích |
|-----------|-----------|
| `createSlice` | Tạo Redux slice |
| `PayloadAction<T>` | Type cho action payload |
| Reducer | Hàm xử lý state changes |
| Selector | Hàm lấy data từ state |
| `useAppSelector` | Hook đọc state |
| `extends` | TypeScript thừa kế interface |

---

## ▶️ Sau khi hoàn thành

Gõ "Xong rồi" để tôi kiểm tra.