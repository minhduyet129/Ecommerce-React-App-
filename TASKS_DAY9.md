# Ngày 9: Cart Page

## 🎯 Mục tiêu
Tạo trang giỏ hàng với đầy đủ chức năng: hiển thị items, xóa, cập nhật số lượng, tính tổng.

---

## 📋 Kiến thức cần nắm

### 1. Dùng multiple selectors

```typescript
import { useAppSelector } from '../hooks/redux';
import { selectCartItems, selectCartTotal } from '../features/cart/slices/cartSlice';

const items = useAppSelector(selectCartItems);
const total = useAppSelector(selectCartTotal);
```

### 2. Empty state handling

```typescript
if (items.length === 0) {
  return <EmptyCart />;
}
```

### 3. Array methods trong Cart

| Method | Dùng |
|--------|-------|
| `.map()` | Hiển thị danh sách items |
| `.filter()` | Lọc item cần xóa |
| `.reduce()` | Tính tổng |
| `.find()` | Tìm item theo id |

---

## 📋 Các bước thực hiện

### Bước 9.1: Tạo CartPage hoàn chỉnh

**Sửa file: `src/pages/CartPage.tsx`**

```typescript
import { Link } from 'react-router-dom';
import { useAppSelector } from '../hooks/redux';
import { useAppDispatch } from '../hooks/redux';
import {
  selectCartItems,
  selectCartTotal,
  removeFromCart,
  updateQuantity,
  clearCart,
} from '../features/cart/slices/cartSlice';
import { Button } from '../components/common/Button';

export function CartPage() {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector(selectCartItems);
  const cartTotal = useAppSelector(selectCartTotal);

  // Trường hợp giỏ trống
  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Shopping Cart</h1>
        <p className="text-gray-600 mb-6">Your cart is empty</p>
        <Link to="/products">
          <Button>Continue Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">
          Shopping Cart ({cartItems.length} items)
        </h1>
        <Button
          variant="outline"
          size="sm"
          onClick={() => dispatch(clearCart())}
        >
          Clear Cart
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Danh sách sản phẩm */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow p-4 flex gap-4"
            >
              {/* Ảnh */}
              <Link to={`/products/${item.id}`}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-24 h-24 object-contain bg-gray-100 rounded"
                />
              </Link>

              {/* Thông tin */}
              <div className="flex-1">
                <Link
                  to={`/products/${item.id}`}
                  className="font-medium text-gray-900 hover:text-blue-600"
                >
                  {item.title}
                </Link>
                <p className="text-blue-600 font-bold">${item.price}</p>

                {/* Số lượng */}
                <div className="flex items-center gap-4 mt-2">
                  <div className="flex items-center border rounded">
                    <button
                      onClick={() =>
                        dispatch(
                          updateQuantity({
                            id: item.id,
                            quantity: item.quantity - 1,
                          })
                        )
                      }
                      className="px-3 py-1 hover:bg-gray-100"
                    >
                      -
                    </button>
                    <span className="px-3">{item.quantity}</span>
                    <button
                      onClick={() =>
                        dispatch(
                          updateQuantity({
                            id: item.id,
                            quantity: item.quantity + 1,
                          })
                        )
                      }
                      className="px-3 py-1 hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>

                  {/* Nút xóa */}
                  <button
                    onClick={() => dispatch(removeFromCart(item.id))}
                    className="text-red-500 hover:text-red-700 text-sm"
                  >
                    Remove
                  </button>
                </div>
              </div>

              {/* Tổng cho item này */}
              <div className="text-right">
                <p className="font-bold">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow p-6 sticky top-4">
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              Order Summary
            </h2>

            <div className="space-y-2 mb-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="border-t pt-2 flex justify-between font-bold">
                <span>Total</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
            </div>

            <Button className="w-full">Proceed to Checkout</Button>

            <Link
              to="/products"
              className="block text-center text-blue-600 hover:underline mt-4"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
```

**Giải thích chi tiết:**

| Phần | Giải thích |
|------|-----------|
| `if (items.length === 0)` | Kiểm tra giỏ trống |
| `sticky top-4` | Summary panel cố định khi scroll |
| `item.price * item.quantity` | Tính tổng cho mỗi item |
| `.toFixed(2)` | Làm tròn 2 chữ số thập phân |
| `dispatch(updateQuantity(...))` | Gửi action cập nhật số lượng |
| `variant="outline"` | Button style (outline thay vì filled) |

---

### Bước 9.2: Button variant "outline"

Kiểm tra Button component có hỗ trợ variant "outline" chưa:

**File: `src/components/common/Button.tsx`**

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
  const baseStyles =
    'font-medium rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300',
    outline:
      'border-2 border-gray-300 text-gray-700 hover:bg-gray-50',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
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

---

## ✅ Checklist sau khi hoàn thành

- [ ] CartPage hiển thị danh sách items
- [ ] Empty cart state (giỏ trống)
- [ ] Nút Clear Cart
- [ ] Nút +/- cập nhật số lượng
- [ ] Nút Remove xóa item
- [ ] Tính tổng tiền
- [ ] Order Summary panel
- [ ] Nút Checkout (mock)

---

## 💡 Test

1. Vào http://localhost:5173/products
2. Thêm vài sản phẩm vào giỏ
3. Vào http://localhost:5173/cart
4. Thử các chức năng: +/- quantity, remove, clear cart

---

## 📚 Kiến thức học được

| Khái niệm | Giải thích |
|-----------|-----------|
| Empty state | Hiển thị khi không có data |
| `sticky` | Element cố định khi scroll |
| `.toFixed(2)` | Format số thập phân |
| Multiple dispatch | Gọi nhiều actions |
| Layout 2 phần | Items list + Summary panel |

---

## ▶️ Sau khi hoàn thành

Gõ "Xong rồi" để tôi kiểm tra.