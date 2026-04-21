# Ngày 5: Product List & ProductCard

## 🎯 Mục tiêu
Hiển thị danh sách sản phẩm từ API và tạo component ProductCard.

---

## 📋 Kiến thức cần nắm trước

### 1. RTK Query Hooks hoạt động thế nào?

Khi bạn tạo API với RTK Query như Ngày 4, nó tự động tạo ra các hooks:

```typescript
// Trong productApi.ts đã tạo:
// export const { useGetProductsQuery, useGetProductByIdQuery } = productApi;

// Cách dùng trong component:
const { data, isLoading, error } = useGetProductsQuery();
```

**Ý nghĩa các biến:**

| Biến | Kiểu | Ý nghĩa |
|------|------|---------|
| `data` | `Product[] \| undefined` | Dữ liệu trả về từ API |
| `isLoading` | `boolean` | Đang loading = true |
| `error` | `Error \| undefined` | Có lỗi thì chứa object lỗi |
| `isSuccess` | `boolean` | Load thành công = true |

---

### 2. Conditional Rendering trong React

```typescript
// Cách hiển thị có điều kiện:
{isLoading && <p>Loading...</p>}
{error && <p>Lỗi!</p>}
{data && <p>Có {data.length} sản phẩm</p>}

// Hoặc dùng if-else:
if (isLoading) return <Loading />;
if (error) return <Error />;
return <Products data={data} />;
```

---

## 📋 Các bước thực hiện

### Bước 5.1: Tạo ProductCard Component

**File: `src/features/products/components/ProductCard.tsx`**

```typescript
import { Link } from 'react-router-dom';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      to={`/products/${product.id}`}
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
    >
      {/* Ảnh sản phẩm */}
      <div className="h-48 p-4 flex items-center justify-center bg-gray-100">
        <img
          src={product.image}
          alt={product.title}
          className="h-full object-contain"
        />
      </div>

      {/* Thông tin sản phẩm */}
      <div className="p-4">
        <p className="text-sm text-gray-500 capitalize">{product.category}</p>
        <h3 className="font-medium text-gray-900 line-clamp-2 mb-2">
          {product.title}
        </h3>
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-blue-600">
            ${product.price}
          </span>
          <div className="flex items-center text-sm text-gray-500">
            <span>★ {product.rating.rate}</span>
            <span className="ml-1">({product.rating.count})</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
```

**Giải thích chi tiết:**

| Phần | Giải thích |
|------|-----------|
| `interface ProductCardProps` | Định nghĩa props cho component |
| `product: Product` | Nhận vào 1 object Product |
| `<Link to={...}>` | Tạo link đến trang chi tiết |
| `product.id` | ID để tạo URL động `/products/1` |
| `className="line-clamp-2"` | Giới hạn hiển thị 2 dòng |
| `capitalize` | Viết hoa chữ cái đầu (CSS) |
| `object-contain` | Giữ tỷ lệ ảnh, không bị méo |

---

### Bước 5.2: Cập nhật ProductListPage

**File: `src/pages/ProductListPage.tsx`**

```typescript
import { useGetProductsQuery } from '../features/products/api/productApi';
import { ProductCard } from '../features/products/components/ProductCard';

export function ProductListPage() {
  // Gọi API lấy danh sách sản phẩm
  const { data: products, isLoading, error } = useGetProductsQuery();

  // Hiển thị trạng thái loading
  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-blue-600 border-t-transparent"></div>
        <p className="mt-2 text-gray-600">Loading products...</p>
      </div>
    );
  }

  // Hiển thị khi có lỗi
  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
        <p className="text-red-500">Error loading products</p>
      </div>
    );
  }

  // Hiển thị danh sách sản phẩm
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">All Products</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products?.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
```

**Giải thích chi tiết:**

| Phần | Giải thích |
|------|-----------|
| `useGetProductsQuery()` | Hook tự động gọi API GET /products |
| `data: products` | Đổi tên data thành products cho dễ đọc |
| `key={product.id}` | React cần key để theo dõi items |
| `grid grid-cols-1` | Grid 1 cột trên mobile |
| `sm:grid-cols-2` | 2 cột từ breakpoint sm trở lên |
| `lg:grid-cols-3` | 3 cột từ breakpoint lg trở lên |

**Grid breakpoints của Tailwind:**
- `sm` = 640px
- `md` = 768px
- `lg` = 1024px
- `xl` = 1280px

---

### Bước 5.3: CSS Loading Spinner

**Thêm vào `src/index.css` (cuối file):**

```css
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.animate-spin {
  animation: spin 1s linear infinite;
}
```

Hoặc dùng class có sẵn của Tailwind: `animate-spin`

---

## ✅ Checklist sau khi hoàn thành

- [ ] Tạo `src/features/products/components/ProductCard.tsx`
- [ ] Cập nhật `src/pages/ProductListPage.tsx` để dùng API
- [ ] Hiển thị loading state
- [ ] Hiển thị error state
- [ ] Hiển thị danh sách products với grid layout

---

## 💡 Cách test

1. Chạy `npm run dev`
2. Mở http://localhost:5173/products
3. Sẽ thấy:
   - Loading spinner trong 1-2 giây
   - Danh sách sản phẩm hiện ra
   - Click vào sản phẩm sẽ chuyển sang `/products/:id`

---

## 📚 Kiến thức học được

| Khái niệm | Giải thích |
|-----------|-----------|
| RTK Query hooks | Tự động gọi API, quản lý loading/error |
| Conditional rendering | Hiển thị theo điều kiện `{condition && <Component />}` |
| Grid layout | Sắp xếp items theo lưới |
| Responsive | Thay đổi layout theo kích thước màn hình |
| Key prop | Giúp React theo dõi items trong list |

---

## ▶️ Sau khi hoàn thành

Gõ "Xong rồi" để tôi kiểm tra.