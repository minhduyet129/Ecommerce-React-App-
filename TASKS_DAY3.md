# Ngày 3: Routing

## 🎯 Mục tiêu
Thiết lập React Router để chuyển giữa các trang.

---

## 📋 Các bước thực hiện

### Bước 3.1: Tạo các Page cơ bản

**1. Tạo `src/pages/HomePage.tsx`:**

```typescript
import { Link } from 'react-router-dom';

export function HomePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to Our Shop
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Find the best products at the best prices
        </p>
        <Link
          to="/products"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Browse Products
        </Link>
      </div>
    </div>
  );
}
```

**2. Tạo `src/pages/ProductListPage.tsx`:**

```typescript
export function ProductListPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Products</h1>
      <p className="text-gray-600">Products loading...</p>
    </div>
  );
}
```

**3. Tạo `src/pages/ProductDetailPage.tsx`:**

```typescript
import { useParams, Link } from 'react-router-dom';

export function ProductDetailPage() {
  const { id } = useParams();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/products" className="text-blue-600 hover:underline mb-4 inline-block">
        ← Back to Products
      </Link>
      <h1 className="text-2xl font-bold text-gray-900">Product Detail</h1>
      <p className="text-gray-600">Product ID: {id}</p>
    </div>
  );
}
```

**Giải thích:**
- `useParams()` = lấy parameters từ URL (vd: /products/:id)
- `<Link>` = navigation không reload

**4. Tạo `src/pages/CartPage.tsx`:**

```typescript
import { Link } from 'react-router-dom';

export function CartPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Shopping Cart</h1>
      <p className="text-gray-600 mb-4">Your cart is empty</p>
      <Link to="/products" className="text-blue-600 hover:underline">
        Continue Shopping
      </Link>
    </div>
  );
}
```

---

### Bước 3.2: Cấu hình Routes

**Tạo file `src/App.tsx`:**

```typescript
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { ProductListPage } from './pages/ProductListPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-white">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductListPage />} />
            <Route path="/products/:id" element={<ProductDetailPage />} />
            <Route path="/cart" element={<CartPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
```

**Giải thích:**
- `<BrowserRouter>` = bọc app để dùng routing
- `<Routes>` = chứa tất cả routes
- `<Route path="/products/:id" element={<ProductDetailPage />} />` = route có parameter động
- `:id` = parameter có thể thay đổi, lấy bằng useParams()

---

### Bước 3.3: Cập nhật Header Navigation

**Sửa `src/components/layout/Header.tsx`:**

```typescript
import { Link } from 'react-router-dom';

export function Header() {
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
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              0
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
```

---

## ✅ Checklist sau khi hoàn thành

- [ ] 4 pages: HomePage, ProductListPage, ProductDetailPage, CartPage
- [ ] Routes được cấu hình trong App.tsx
- [ ] Navigation hoạt động (click vào link chuyển trang không reload)
- [ ] URL thay đổi đúng

---

## 💡 Tips

**Cách test:**
1. Click "Browse Products" → chuyển sang /products
2. Click cart icon → chuyển sang /cart
3. Click logo → về Home

**Debug:** Mở DevTools (F12) → Network tab → không có request mới khi click link = routing hoạt động

---

## 📚 Kiến thức học được

| Khái niệm | Ý nghĩa |
|-----------|--------|
| BrowserRouter | Wrapper cho routing |
| Routes/Route | Định nghĩa các đường dẫn |
| Link | Thay thế `<a>` để navigate |
| useParams | Lấy parameter từ URL |
| Nested component | Header/Footer trong mọi trang |

---

## ▶️ Sau khi hoàn thành

Gõ "Xong rồi" để tôi kiểm tra và chuyển sang Ngày 4.