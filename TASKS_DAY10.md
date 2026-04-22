# Ngày 10: Polish + Deploy

## 🎯 Mục tiêu
Tối ưu code và deploy lên Vercel/Netlify để có demo trực tiếp.

---

## 📋 Các bước thực hiện

### Bước 10.1: Build kiểm tra lỗi

**Chạy lệnh:**

```bash
npm run build
```

**Ý nghĩa:**
- `tsc -b` = TypeScript compile
- `vite build` = Bundle production
- Nếu có lỗi sẽ báo ngay

---

### Bước 10.2: Tạo README.md

**File: `README.md`**

```markdown
# Ecommerce App

A React ecommerce application built with:
- React + TypeScript
- Redux Toolkit + RTK Query
- Tailwind CSS
- React Router v6
- Vite

## Features

- Browse products from FakeStoreAPI
- View product details
- Add to cart
- Shopping cart management
- Responsive design

## Getting Started

```bash
# Install dependencies
npm install

# Run development
npm run dev

# Build for production
npm run build
```

## Tech Stack

| Technology | Purpose |
|------------|---------|
| React | UI Framework |
| TypeScript | Type Safety |
| Redux Toolkit | State Management |
| RTK Query | API Fetching |
| Tailwind CSS | Styling |
| Vite | Build Tool |

## Project Structure

```
src/
├── components/     # Reusable UI components
├── features/      # Feature-based code (products, cart)
├── pages/        # Route pages
├── store/        # Redux store
└── hooks/        # Custom hooks
```

## License

MIT
```

---

### Bước 10.3: Git commit

```bash
git add .
git commit -m "Complete ecommerce app with cart functionality"
```

---

### Bước 10.4: Deploy lên Vercel

**Cách 1: Vercel CLI**

```bash
npm install -g vercel
vercel
```

**Cách 2: Deploy từ GitHub**

1. Push code lên GitHub:
```bash
git remote add origin https://github.com/yourusername/ecommerce-app.git
git push -u origin master
```

2. Vào https://vercel.com
3. Click "New Project"
4. Import từ GitHub
5. Click "Deploy"

---

### Bước 10.5: Deploy lên Netlify

1. Vào https://netlify.com
2. Click "New site from Git"
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Click "Deploy"

---

## ✅ Checklist sau khi hoàn thành

- [ ] Chạy `npm run build` không lỗi
- [ ] Tạo README.md
- [ ] Git commit
- [ ] Deploy thành công
- [ ] Có link demo

---

## 📚 Kiến thức học được

| Khái niệm | Giải thích |
|-----------|-----------|
| `npm run build` | Tạo production build |
| Vercel | Deploy miễn phí cho React |
| Netlify | Deploy miễn phí, alternative |
| README | Document project |

---

## 🎉 Chúc mừng!

Bạn đã hoàn thành Ecommerce App với đầy đủ tính năng:

- ✅ Danh sách sản phẩm từ API
- ✅ Chi tiết sản phẩm
- ✅ Giỏ hàng (thêm, xóa, cập nhật)
- ✅ Redux state management
- ✅ TypeScript
- ✅ Responsive design
- ✅ Deploy được

**Giờ có thể:**
1. Dùng làm portfolio
2. Khoe trong CV
3. Đi phỏng vấn React/Frontend

---

## ▶️ Kết thúc

Gõ "Hoàn thành" để tôi tổng kết!