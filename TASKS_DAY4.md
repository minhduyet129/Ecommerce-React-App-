# Ngày 4: Product API (RTK Query)

## 🎯 Mục tiêu
Thiết lập API để lấy dữ liệu sản phẩm từ FakeStoreAPI.

---

## 📋 Kiến thức nền tảng

### 1. API là gì?

**API (Application Programming Interface)** = Cách để 2 phần mềm nói chuyện với nhau.

```
Frontend (React)  <--HTTP Request-->  API Server (FakeStoreAPI)
                                                |
                                           Database
```

**Các loại HTTP Request thường dùng:**

| Method | Ý nghĩa | Dùng khi |
|--------|---------|----------|
| `GET` | Lấy dữ liệu | Đọc data |
| `POST` | Tạo mới | Thêm data |
| `PUT/PATCH` | Cập nhật | Sửa data |
| `DELETE` | Xóa | Xóa data |

**FakeStoreAPI** = API miễn phí để practice, cung cấp:
- `GET /products` - Lấy tất cả sản phẩm
- `GET /products/1` - Lấy sản phẩm có id=1
- `GET /products/category/electronics` - Lấy theo category

---

### 2. RTK Query là gì?

**RTK Query** = Công cụ built-in của Redux Toolkit để:
- Gọi API
- Cache dữ liệu (không gọi lại API nếu đã có)
- Tự động loading/error states

**So sánh với cách truyền thống (useEffect + axios):**

```typescript
// ❌ Cách cũ: Tự viết
const [data, setData] = useState(null);
const [loading, setLoading] = useState(true);

useEffect(() => {
  fetch('/api/products')
    .then(res => res.json())
    .then(data => {
      setData(data);
      setLoading(false);
    });
}, []);

// ✅ Cách RTK Query: Dùng hook có sẵn
const { data, isLoading } = useGetProductsQuery();
```

**Lợi ích RTK Query:**
- Không cần viết useEffect
- Tự động caching (gọi API 1 lần, dùng lại)
- Tự động loading/error states
- Có thể prefetch (gọi trước khi cần)

---

### 3. Interface trong TypeScript

**Interface** = Định nghĩa "hình dạng" (shape) của một object.

```typescript
// Định nghĩa interface
interface Product {
  id: number;
  title: string;
  price: number;
}

// Sử dụng
const product: Product = {
  id: 1,
  title: "iPhone",
  price: 999
};
// ✓ Hợp lệ

// ❌ Lỗi: thiếu trường
const bad: Product = { id: 1 }; // Error!

// ❌ Lỗi: sai kiểu
const bad2: Product = { id: "1" }; // Error!
```

**Tại sao dùng Interface?**
- Bắt lỗi sớm (compile time)
- IntelliSense trong VS Code
- Documentation tự động

---

### 4. Redux Store là gì?

**Redux** = Thư viện quản lý global state (state dùng chung cho nhiều components).

```
App
 ├── Header (cần biết số lượng giỏ hàng)
 ├── ProductList (cần danh sách sản phẩm)
 ├── ProductDetail (cần chi tiết sản phẩm)
 └── Cart (cần danh sách sản phẩm đã chọn)
      │
      └── Redux Store ─────────────────┘
```

**Cấu trúc Redux:**

```
Store (kho dữ liệu)
 └── Reducers (các slice xử lý data)
      ├── productApi (cache API products)
      └── cart (giỏ hàng)
```

---

## 📋 Các bước thực hiện

### Bước 4.1: Tạo TypeScript Types

**File: `src/features/products/types/index.ts`**

```typescript
export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}
```

**Giải thích:**
- `export` = cho phép import ở file khác
- `interface Product` = định nghĩa hình dạng product
- `rating: { rate: number; count: number }` = nested object

---

### Bước 4.2: Tạo RTK Query API

**File: `src/features/products/api/productApi.ts`**

```typescript
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Product } from '../types';

export const productApi = createApi({
  reducerPath: 'productApi',           // Tên để truy cập trong store
  baseQuery: fetchBaseQuery({         // Cách gọi API
    baseUrl: 'https://fakestoreapi.com' // URL gốc
  }),
  endpoints: (builder) => ({           // Định nghĩa các endpoints
    // GET /products
    getProducts: builder.query<Product[], void>({
      query: () => '/products',
    }),
    // GET /products/:id
    getProductById: builder.query<Product, number>({
      query: (id) => `/products/${id}`,
    }),
  }),
});

// Export hooks tự động tạo
export const { useGetProductsQuery, useGetProductByIdQuery } = productApi;
```

**Giải thích từng dòng:**

| Dòng | Ý nghĩa |
|------|---------|
| `createApi()` | Tạo API slice |
| `reducerPath` | Tên để truy cập trong Redux DevTools |
| `fetchBaseQuery` | Hàm có sẵn, giống fetch() |
| `baseUrl` | URL gốc của API |
| `endpoints` | Các API endpoints |
| `builder.query()` | Định nghĩa GET request |
| `query: () => '/products'` | Gọi GET /products |
| `query: (id) => \`/products/${id}\`` | Gọi GET /products/1 |
| `Product[]` | Array of Products |
| `Product` | Single Product |

---

### Bước 4.3: Setup Redux Store

**File: `src/store/index.ts`**

```typescript
import { configureStore } from '@reduxjs/toolkit';
import { productApi } from '../features/products/api/productApi';

export const store = configureStore({
  reducer: {
    // Thêm reducer của API vào store
    [productApi.reducerPath]: productApi.reducer,
  },
  // Thêm middleware để RTK Query hoạt động
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productApi.middleware),
});

// Type cho state (dùng trong useAppSelector)
export type RootState = ReturnType<typeof store.getState>;
// Type cho dispatch (dùng trong useAppDispatch)
export type AppDispatch = typeof store.dispatch;
```

**Giải thích:**

| Phần | Ý nghĩa |
|------|---------|
| `configureStore()` | Tạo Redux store |
| `reducer: { [productApi.reducerPath]: productApi.reducer }` | Thêm API reducer |
| `middleware` | Middleware xử lý API calls |
| `.concat(productApi.middleware)` | Nối thêm RTK Query middleware |
| `RootState` | Type cho toàn bộ state |
| `AppDispatch` | Type cho dispatch function |

---

### Bước 4.4: Tạo Typed Hooks

**File: `src/hooks/redux.ts`**

```typescript
import { type TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../store';

// Dispatch có type-safety
export const useAppDispatch = () => useDispatch<AppDispatch>();

// Selector có type-safety
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
```

**Giải thích:**

| Phần | Ý nghĩa |
|------|---------|
| `type TypedUseSelectorHook` | Import type (không phải value) |
| `useDispatch<AppDispatch>()` | Dispatch với type chính xác |
| `TypedUseSelectorHook<RootState>` | Selector với type chính xác |
| `useAppSelector(state => state.cart.items)` | VS Code sẽ gợi ý đúng properties |

**Tại sao cần Typed Hooks?**

```typescript
// ❌ Không có type
const items = useSelector(state => state.cart.items);
// VS Code không biết state.cart tồn tại không

// ✅ Có type
const items = useAppSelector(state => state.cart.items);
// VS Code biết chính xác cấu trúc state
```

---

### Bước 4.5: Kết nối Store với App

**File: `src/main.tsx`**

```typescript
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'  // Import Provider
import { store } from './store'         // Import store đã tạo
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>   {/* Bao quanh App với Provider */}
      <App />
    </Provider>
  </StrictMode>,
)
```

**Giải thích:**

| Phần | Ý nghĩa |
|------|---------|
| `Provider` | Component cung cấp Redux store |
| `store={store}` | Truyền store vào Provider |
| Tất cả components bên trong có thể dùng `useAppSelector` và `useAppDispatch` |

---

## ✅ Checklist sau khi hoàn thành

- [ ] Product interface trong `src/features/products/types/index.ts`
- [ ] productApi trong `src/features/products/api/productApi.ts`
- [ ] Store trong `src/store/index.ts`
- [ ] Typed hooks trong `src/hooks/redux.ts`
- [ ] Provider trong `src/main.tsx`

---

## 💡 Test

Sau khi hoàn thành, chạy `npm run dev` để đảm bảo không có lỗi.

---

## 📚 Tóm tắt kiến thức

### RTK Query

| Khái niệm | Giải thích |
|-----------|-----------|
| `createApi` | Tạo API slice |
| `fetchBaseQuery` | Hàm gọi API có sẵn |
| `endpoints` | Các API endpoints |
| `builder.query` | Tạo GET request |
| Hooks auto-generated | `useGetProductsQuery()`, `useGetProductByIdQuery()` |

### Redux

| Khái niệm | Giải thích |
|-----------|-----------|
| `configureStore` | Tạo store |
| `Provider` | Cung cấp store cho app |
| `useAppSelector` | Đọc state |
| `useAppDispatch` | Gửi action |

### TypeScript

| Khái niệm | Giải thích |
|-----------|-----------|
| `interface` | Định nghĩa shape của object |
| `type` | Định nghĩa type alias |
| `import type` | Chỉ import type (không import value) |

---

## ▶️ Sau khi hoàn thành

Gõ "Xong rồi" để tôi kiểm tra.