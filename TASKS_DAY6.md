# Ngày 6: Product Detail Page

## 🎯 Mục tiêu
Tạo trang chi tiết sản phẩm với API call theo ID.

---

## 📋 Kiến thức cần nắm

### 1. useParams() - Lấy tham số từ URL

```typescript
// URL: /products/5
const { id } = useParams();
// id = "5" (string)

// URL: /products/hello
const { id } = useParams();
// id = "hello"
```

**Lưu ý:** `useParams()` trả về **string**, cần convert sang **number** nếu dùng cho API.

---

### 2. Dùng hook với tham số

```typescript
// useGetProductsQuery() - không cần tham số
const { data } = useGetProductsQuery();

// useGetProductByIdQuery(id) - cần tham số
const productId = Number(id); // convert string -> number
const { data } = useGetProductByIdQuery(productId);
```

---

## 📋 Các bước thực hiện

### Bước 6.1: Cập nhật ProductDetailPage

**File: `src/pages/ProductDetailPage.tsx`**

```typescript
import { useParams, Link } from 'react-router-dom';
import { useGetProductByIdQuery } from '../features/products/api/productApi';
import { Button } from '../components/common/Button';

export function ProductDetailPage() {
  // Lấy id từ URL
  const { id } = useParams<{ id: string }>();
  const productId = Number(id);

  // Gọi API lấy chi tiết sản phẩm
  const { data: product, isLoading, error } = useGetProductByIdQuery(productId);

  // Hiển thị loading
  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-blue-600 border-t-transparent"></div>
        <p className="mt-2 text-gray-600">Loading...</p>
      </div>
    );
  }

  // Hiển thị lỗi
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

  // Hiển thị chi tiết sản phẩm
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Nút quay lại */}
      <Link
        to="/products"
        className="text-blue-600 hover:underline mb-6 inline-block"
      >
        ← Back to Products
      </Link>

      {/* Layout 2 cột: Ảnh | Thông tin */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Cột 1: Ảnh */}
        <div className="bg-gray-100 rounded-lg p-8 flex items-center justify-center">
          <img
            src={product.image}
            alt={product.title}
            className="h-80 object-contain"
          />
        </div>

        {/* Cột 2: Thông tin */}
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
          
          {/* Nút thêm vào giỏ - sẽ làm ở ngày sau */}
          <Button className="w-full md:w-auto">
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
}
```

**Giải thích chi tiết:**

| Phần | Giải thích |
|------|-----------|
| `useParams<{ id: string }>()` | Generic type để TypeScript biết id là string |
| `Number(id)` | Convert string "5" thành number 5 |
| `useGetProductByIdQuery(productId)` | Gọi API với id cụ thể |
| `data: product` | Đổi tên data thành product |
| `error \|\| !product` | Kiểm tra cả error và product null |
| `grid-cols-1 md:grid-cols-2` | 1 cột mobile, 2 cột desktop |
| `object-contain` | Ảnh giữ tỷ lệ, không bị méo |
| `capitalize` | Viết hoa chữ đầu |

---

## ✅ Checklist sau khi hoàn thành

- [ ] Sử dụng `useParams()` để lấy id
- [ ] Convert id sang number
- [ ] Gọi `useGetProductByIdQuery(productId)`
- [ ] Hiển thị loading state
- [ ] Hiển thị error/not found state
- [ ] Hiển thị thông tin sản phẩm (tên, giá, mô tả, đánh giá)
- [ ] Thêm nút "Add to Cart" (Button component)

---

## 💡 Cách test

1. Vào http://localhost:5173/products
2. Click vào 1 sản phẩm
3. Sẽ chuyển sang `/products/:id`
4. Hiển thị chi tiết sản phẩm
5. Click "Back to Products" quay lại

---

## 📚 Kiến thức học được

| Khái niệm | Giải thích |
|-----------|-----------|
| `useParams` | Lấy URL parameters |
| Generic types | `<{ id: string }>` định kiểu params |
| Number() | Convert string sang number |
| Grid 2 cột | Responsive layout |

---

## ▶️ Sau khi hoàn thành

Gõ "Xong rồi" để tôi kiểm tra.