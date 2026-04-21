# Ngày 1: Setup môi trường

## 🎯 Mục tiêu
Tạo project React với TypeScript và cài đặt tất cả dependencies cần thiết.

---

## 📋 Các bước thực hiện

### Bước 1.1: Tạo project Vite

**Mở terminal (PowerShell hoặc CMD) tại thư mục dự án và chạy:**

```bash
npm create vite@latest . -- --template react-ts
```

**Giải thích:**
- `npm create vite@latest` = dùng Vite để tạo project mới
- `.` = tạo tại thư mục hiện tại
- `-- --template react-ts` = dùng template React + TypeScript

**Lưu ý:** Terminal sẽ hỏi "Current directory is not empty. Continue?" → nhập `y` rồi Enter.

---

### Bước 1.2: Cài đặt dependencies

**Sau khi project được tạo, chạy:**

```bash
npm install
```

**Giải thích:** Cài đặt tất cả packages mặc định của Vite.

**Tiếp theo, cài thêm các packages cần thiết:**

```bash
npm install react-router-dom axios @reduxjs/toolkit react-redux
```

**Giải thích:**
- `react-router-dom` - Thư viện để tạo routing (chuyển trang)
- `axios` - Thư viện để gọi API (lấy dữ liệu từ server)
- `@reduxjs/toolkit` - Công cụ chính thức để quản lý state (Redux)
- `react-redux` - Kết nối React với Redux

---

### Bước 1.3: Setup Tailwind CSS

**Cài đặt Tailwind CSS:**

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

**Giải thích:**
- `-D` = cài như devDependencies (chỉ cần khi dev, không cần khi deploy)
- `tailwindcss` = CSS framework không có class
- `postcss` + `autoprefixer` = công cụ để Tailwind hoạt động
- `npx tailwindcss init -p` = tạo file cấu hình `tailwind.config.js` và `postcss.config.js`

**Tiếp theo, cấu hình Tailwind:**

Mở file `tailwind.config.js` và thay thế nội dung:

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

**Thêm Tailwind vào CSS:**

Mở file `src/index.css` và thay thế toàn bộ:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

---

### Bước 1.4: Tạo folder structure

**Tạo các thư mục sau trong `src/`:**

```
src/
├── components/
│   ├── common/
│   └── layout/
├── features/
│   ├── products/
│   │   ├── api/
│   │   ├── components/
│   │   └── types/
│   └── cart/
│       ├── components/
│       └── slices/
├── pages/
├── store/
├── hooks/
└── utils/
```

**Cách tạo (PowerShell):**

```bash
mkdir src/components/common,src/components/layout,src/features/products/api,src/features/products/components,src/features/products/types,src/features/cart/components,src/features/cart/slices,src/pages,src/store,src/hooks,src/utils
```

---

### Bước 1.5: Khởi tạo Git

**Chạy:**

```bash
git init
git add .
git commit -m "Initial commit: Setup React + TypeScript + Tailwind"
```

**Giải thích:**
- `git init` = bắt đầu theo dõi thay đổi với Git
- `git add .` = thêm tất cả files vào staging
- `git commit -m` = lưu lại với message mô tả

---

## ✅ Checklist sau khi hoàn thành

- [ ] Project được tạo với React + TypeScript
- [ ] Chạy `npm run dev` thấy trang web mặc định
- [ ] Cài đặt đủ 4 packages: react-router-dom, axios, @reduxjs/toolkit, react-redux
- [ ] Tailwind CSS hoạt động (text có màu khác)
- [ ] Tất cả folders được tạo trong src/
- [ ] Git repo được khởi tạo

---

## 💡 Commands tóm tắt

```bash
# 1. Tạo project
npm create vite@latest . -- --template react-ts

# 2. Cài packages mặc định
npm install

# 3. Cài thêm packages
npm install react-router-dom axios @reduxjs/toolkit react-redux

# 4. Setup Tailwind
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# 5. Tạo folders
mkdir src/components/common,src/components/layout,src/features/products/api,src/features/products/components,src/features/products/types,src/features/cart/components,src/features/cart/slices,src/pages,src/store,src/hooks,src/utils

# 6. Git init
git init
git add .
git commit -m "Initial commit"
```

---

## ❓ Khi gặp lỗi

**Lỗi: "Current directory is not empty"**
→ Tạo project trong folder mới hoặc xóa files tạm trước

**Lỗi: "npm is not recognized"**
→ Cài Node.js: https://nodejs.org

**Lỗi: "Permission denied"**
→ Mở terminal với quyền Administrator

---

## ▶️ Sau khi hoàn thành

Gõ "Xong rồi" hoặc "Done" để tôi kiểm tra và chuyển sang Ngày 2.