# Ecommerce App - Lộ trình học React thực tế

## 📅 Tổng quan

| Thông tin | Chi tiết |
|----------|---------|
| Thời gian | 10 ngày |
| Tech Stack | React + TypeScript + Redux Toolkit + Tailwind |
| API | FakeStoreAPI |
| Target | Xây dựng project thực tế để đi làm |

---

## 🛠️ Tech Stack

| Công nghệ | Vai trò |
|-----------|--------|
| Vite + React | Build tool, framework |
| TypeScript | Type safety |
| Redux Toolkit | Global state (cart) |
| React Router v6 | Routing |
| Axios | API fetching |
| Tailwind CSS | Styling |

---

## 📁 Cấu trúc Project (Feature-based)

```
src/
├── assets/
├── components/
│   ├── common/          # Button, Input, Loading, Error
│   └── layout/          # Header, Footer
├── features/
│   ├── products/
│   │   ├── api/        # RTK Query APIs
│   │   ├── components/  # ProductCard, ProductList
│   │   └── types/      # TypeScript interfaces
│   └── cart/
│       ├── components/ # CartItem, CartSummary
│       └── slices/     # Redux slices
├── pages/              # Route pages
├── store/              # Redux store config
├── hooks/              # Custom hooks
└── utils/              # Helpers
```

---

## 📅 Chi tiết từng ngày

### Ngày 1: Setup môi trường
- [ ] 1.1 Tạo project Vite + React + TypeScript
- [ ] 1.2 Cài đặt dependencies
- [ ] 1.3 Setup Tailwind CSS
- [ ] 1.4 Tạo folder structure
- [ ] 1.5 Git init

### Ngày 2: Components + Layouts
- [ ] 2.1 Button component
- [ ] 2.2 Input component
- [ ] 2.3 Header component
- [ ] 2.4 Footer component

### Ngày 3: Routing
- [ ] 3.1 Setup React Router v6
- [ ] 3.2 Tạo các routes
- [ ] 3.3 Page components cơ bản

### Ngày 4: Product API
- [ ] 4.1 Tạo TypeScript types
- [ ] 4.2 Tạo RTK Query API
- [ ] 4.3 Setup Redux store

### Ngày 5: Product List
- [ ] 5.1 ProductCard component
- [ ] 5.2 ProductList page
- [ ] 5.3 Loading/Error handling

### Ngày 6: Product Detail
- [ ] 6.1 ProductDetail page
- [ ] 6.2 Fetch by ID
- [ ] 6.3 Back navigation

### Ngày 7: Redux Cart Setup
- [ ] 7.1 Tạo cartSlice
- [ ] 7.2 Cart actions (add, remove, update)
- [ ] 7.3 Cart selectors
- [ ] 7.4 Integrate với store

### Ngày 8: Add to Cart
- [ ] 8.1 Add to Cart button
- [ ] 8.2 Header cart badge
- [ ] 8.3 Optimistic updates

### Ngày 9: Cart Page
- [ ] 9.1 CartItem component
- [ ] 9.2 CartSummary (total)
- [ ] 9.3 Remove/Update quantity
- [ ] 9.4 Empty cart state

### Ngày 10: Polish + Deploy
- [ ] 10.1 Responsive design
- [ ] 10.2 Code splitting
- [ ] 10.3 Deploy Vercel
- [ ] 10.4 GitHub README

---

## ✅ Skills thu được

- React Functional Components + Hooks
- Redux Toolkit (createSlice, RTK Query)
- TypeScript (interfaces, types, generics)
- React Router v6
- API Fetching + Error Handling
- Responsive CSS
- Git Workflow
- Deployment