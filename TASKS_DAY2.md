# Ngày 2: Components + Layouts

## 🎯 Mục tiêu
Tạo các UI components cơ bản và layout chính (Header, Footer).

---

## 📋 Các bước thực hiện

### Bước 2.1: Button Component

**Tạo file `src/components/common/Button.tsx`:**

```typescript
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}: ButtonProps) {
  const baseStyles = 'font-medium rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300',
    outline: 'border-2 border-gray-300 text-gray-700 hover:bg-gray-50'
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg'
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
```

**Giải thích:**
- `interface ButtonProps` = định nghĩa các props cho Button (dùng TypeScript)
- `extends React.ButtonHTMLAttributes<HTMLButtonElement>` = thừa kế tất cả props mặc định của HTML button (onClick, disabled, etc.)
- `variant` = loại button (primary=blue, secondary=gray, outline=không màu)
- `size` = kích thước button
- `className` = cho phép thêm class CSS tùy chỉnh
- `...props` = spread tất cả props còn lại vào button

---

### Bước 2.2: Input Component

**Tạo file `src/components/common/Input.tsx`:**

```typescript
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className = '', id, ...props }: InputProps) {
  const inputId = id || props.name;

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`
          w-full px-4 py-2 border rounded-lg
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
          ${error ? 'border-red-500' : 'border-gray-300'}
          ${className}
        `}
        {...props}
      />
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
}
```

**Giải thích:**
- `label` = hiển thị nhãn cho input
- `error` = hiển thị thông báo lỗi validation
- `id || props.name` = tạo id tự động nếu không truyền
- Conditional rendering: `{label && (...)}` = chỉ hiển thị label khi có truyền vào

---

### Bước 2.3: Header Component

**Tạo file `src/components/layout/Header.tsx`:**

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
            {/* Cart Badge */}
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

**Giải thích:**
- `<Link>` từ react-router-dom = tạo navigation không reload trang
- SVG icons = dùng inline SVG cho icon (không cần thư viện)
- `hover:text-blue-600` = đổi màu khi di chuột
- `hidden md:flex` = ẩn trên mobile, hiển thị từ md trở lên

---

### Bước 2.4: Footer Component

**Tạo file `src/components/layout/Footer.tsx`:**

```typescript
export function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="text-white font-semibold mb-4">About</h3>
            <p className="text-sm">
              Your go-to store for quality products at great prices.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white">Contact Us</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <p className="text-sm">Email: support@shop.com</p>
            <p className="text-sm">Phone: (123) 456-7890</p>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-sm text-center">
          © {new Date().getFullYear()} Shop. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
```

---

### Bước 2.5: Cập nhật App.tsx

**Sửa file `src/App.tsx`:**

```typescript
import { BrowserRouter } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          {/* Nội dung các page sẽ thêm vào đây */}
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
```

**Giải thích:**
- `BrowserRouter` = bọc app để dùng được routing
- `min-h-screen flex flex-col` = layout dọc, chiều cao tối thiểu = màn hình
- `flex-1` cho main = chiếm phần còn lại, đẩy footer xuống

---

## ✅ Checklist sau khi hoàn thành

- [ ] Button component với variant và size
- [ ] Input component với label và error
- [ ] Header với logo, nav, cart icon
- [ ] Footer với 3 columns
- [ ] App.tsx sử dụng Header/Footer
- [ ] Chạy dev server xem kết quả

---

## 💡 Tips

**Mở dev server:**
```bash
npm run dev
```

**Kiểm tra:** Mở http://localhost:5173/ sẽ thấy Header + Footer của shop.

**Nếu lỗi TypeScript:** Đảm bảo export các components.

---

## ▶️ Sau khi hoàn thành

Gõ "Xong rồi" để tôi kiểm tra và chuyển sang Ngày 3.