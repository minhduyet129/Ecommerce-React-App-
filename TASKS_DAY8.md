# Ngày 8: Add to Cart

## 🎯 Mục tiêu
Thêm sản phẩm vào giỏ hàng từ trang chi tiết sản phẩm.

---

## 📋 Kiến thức cần nắm

### 1. Dispatch Action trong React

**Dispatch** = Gửi action để thay đổi Redux state.

```typescript
import { useAppDispatch } from '../../hooks/redux';
import { addToCart } from '../features/cart/slices/cartSlice';

// Trong component:
const dispatch = useAppDispatch();

// Gửi action
dispatch(addToCart(product));
```

---

### 2. Dùng event handler trong Button

```typescript
<Button onClick={() => {
  // Code xử lý khi click
}}>
  Add to Cart
</Button>
```

---

## 📋 Các bước thực hiện

### Bước 8.1: Cập nhật ProductDetailPage

**Sửa file: `src/pages/ProductDetailPage.tsx`**

```typescript
import { useParams, Link } from 'react-router-dom';
import { useGetProductByIdQuery } from '../features/products/api/productApi';
import { useAppDispatch } from '../hooks/redux';
import { addToCart } from '../features/cart/slices/cartSlice';
import { Button } from '../components/common/Button';

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const productId = Number(id);
  const dispatch = useAppDispatch();

  const { data: product, isLoading, error } = useGetProductByIdQuery(productId);

  // Hàm xử lý thêm vào giỏ
  const handleAddToCart = () => {
    if (product) {
      dispatch(addToCart(product));
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-blue-600 border-t-transparent"></div>
        <p className="mt-2 text-gray-600">Loading...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
        <p className="text-red-500">Product not found</p>
        <Link to="/products" className="text-blue-600 hover:underline mt-2 inline-block">
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        to="/products"
        className="text-blue-600 hover:underline mb-6 inline-block"
      >
        ← Back to Products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Ảnh */}
        <div className="bg-gray-100 rounded-lg p-8 flex items-center justify-center">
          <img
            src={product.image}
            alt={product.title}
            className="h-80 object-contain"
          />
        </div>

        {/* Thông tin */}
        <div>
          <p className="text-sm text-gray-500 capitalize mb-2">
            {product.category}
          </p>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {product.title}
          </h1>
          <div className="flex items-center mb-4">
            <span className="text-2xl font-bold text-blue-600">
              ${product.price}
            </span>
            <span className="ml-4 text-sm text-gray-500">
              ★ {product.rating.rate} ({product.rating.count} reviews)
            </span>
          </div>
          <p className="text-gray-600 mb-6">
            {product.description}
          </p>

          {/* Nút Add to Cart */}
          <Button onClick={handleAddToCart} className="w-full md:w-auto">
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
}
```

**Giải thích:**

| Phần | Giải thích |
|------|-----------|
| `useAppDispatch()` | Lấy hàm dispatch |
| `dispatch(addToCart(product))` | Gửi action với product làm payload |
| `const handleAddToCart = () => {...}` | Hàm xử lý click |
| `onClick={handleAddToCart}` | Gắn event handler vào Button |

---

### Bước 8.2: Thêm vào ProductListPage (Bonus)

Nếu muốn, có thể thêm nút "Add to Cart" vào ProductCard trong ProductListPage.

**File: `src/features/products/components/ProductCard.tsx`**

```typescript
import { Link } from "react-router-dom";
import type { Product } from "../types";
import { useAppDispatch } from "../../../hooks/redux";
import { addToCart } from "../../cart/slices/cartSlice";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const dispatch = useAppDispatch();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Ngăn chuyển trang
    e.stopPropagation(); // Ngăn event bubble lên Link
    dispatch(addToCart(product));
  };

  return (
    <Link
      to={`/products/${product.id}`}
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow block"
    >
      <div className="h-48 p-4 flex items-center justify-center bg-gray-100">
        <img
          src={product.image}
          alt={product.title}
          className="h-full object-contain"
        />
      </div>
      <div className="p-4">
        <p className="text-sm text-gray-500 capitalize">{product.category}</p>
        <h3 className="font-medium text-gray-900 line-clamp-2 mb-2">
          {product.title}
        </h3>
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-blue-600">${product.price}</span>
          <button
            onClick={handleAddToCart}
            className="text-sm bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
          >
            Add
          </button>
        </div>
        <div className="flex items-center text-sm text-gray-500 mt-2">
          <span>★ {product.rating.rate}</span>
          <span className="ml-1">({product.rating.count})</span>
        </div>
      </div>
    </Link>
  );
}
```

**Giải thích:**

| Phần | Giải thích |
|------|-----------|
| `e.preventDefault()` | Ngăn Link chuyển trang |
| `e.stopPropagation()` | Ngăn event bubble lên parent |
| `onClick` trên button | Xử lý click độc lập |

---

## ✅ Checklist sau khi hoàn thành

- [ ] ProductDetailPage: thêm `useAppDispatch`
- [ ] ProductDetailPage: thêm hàm `handleAddToCart`
- [ ] ProductDetailPage: gắn `onClick` vào Button
- [ ] Test: Click "Add to Cart" → badge tăng

---

## 💡 Test

1. Vào http://localhost:5173/products
2. Click vào 1 sản phẩm
3. Click "Add to Cart"
4. Header badge hiển thị số lượng

---

## 📚 Kiến thức học được

| Khái niệm | Giải thích |
|-----------|-----------|
| `useAppDispatch()` | Lấy dispatch function |
| `dispatch(action)` | Gửi action để thay đổi state |
| `onClick` | Event handler cho click |
| `e.preventDefault()` | Ngăn behavior mặc định |
| `e.stopPropagation()` | Ngăn event bubble |

---

## ▶️ Sau khi hoàn thành

Gõ "Xong rồi" để tôi kiểm tra.