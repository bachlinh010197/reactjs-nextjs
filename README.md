# 🛒 E-Commerce SaaS Admin Dashboard

Hệ thống quản trị e-commerce **multi-tenant SaaS** xây dựng trên nền tảng **Next.js** với kiến trúc **Microservices**, hỗ trợ quản lý toàn diện hoạt động kinh doanh trực tuyến.

## 📋 Tổng quan dự án

| Thông tin | Chi tiết |
|---|---|
| **Loại dự án** | Multi-tenant SaaS E-Commerce Platform |
| **Kiến trúc** | Microservices |
| **Framework** | Next.js 16 (App Router) |
| **Ngôn ngữ** | TypeScript |
| **Giao diện** | Responsive (Desktop & Mobile) |

## 🛠️ Tech Stack

### Frontend Core
- **Next.js 16** — App Router, SSR/CSR, Server Components
- **React 19** — UI Library
- **TypeScript** — Type safety

### State Management
- **Zustand** — Client state (auth, cart, UI)
- **React Query (TanStack)** — Server state, caching, mutations

### UI / Styling
- **Tailwind CSS v4** — Utility-first CSS
- **Shadcn/UI** — Component library (Button, Table, Dialog, Sidebar, Form...)
- **Lucide React** — Icon library

### Forms & Validation
- **React Hook Form** — Form management
- **Zod** — Schema validation

### API Integration
- **Axios** — HTTP client với interceptors (auth token, error handling)
- **RESTful API** — Chuẩn REST cho tất cả endpoints

### Authentication
- **NextAuth v5** — Authentication framework
- **Zustand Persist** — Token persistence

### Testing
- **Jest** — Unit testing
- **Cypress** — End-to-end testing
- **Testing Library** — React component testing

## 📁 Cấu trúc dự án

```
src/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout (QueryProvider, Toaster)
│   ├── page.tsx                  # Redirect → /admin
│   ├── login/
│   │   └── page.tsx              # Trang đăng nhập
│   └── admin/
│       ├── layout.tsx            # Admin layout (Sidebar + Header)
│       ├── page.tsx              # Dashboard - Tổng quan
│       ├── products/
│       │   ├── page.tsx          # Danh sách sản phẩm
│       │   └── new/page.tsx      # Thêm sản phẩm mới
│       ├── orders/page.tsx       # Quản lý đơn hàng
│       ├── customers/page.tsx    # Quản lý khách hàng
│       ├── promotions/page.tsx   # Quản lý khuyến mãi
│       ├── shipping/page.tsx     # Quản lý vận chuyển
│       ├── users/page.tsx        # Quản lý người dùng
│       ├── reports/page.tsx      # Báo cáo & thống kê
│       ├── notifications/page.tsx# Thông báo hệ thống
│       └── settings/page.tsx     # Cài đặt cửa hàng & SEO
│
├── components/
│   ├── layout/
│   │   ├── admin-sidebar.tsx     # Sidebar navigation
│   │   └── admin-header.tsx      # Header với user menu
│   ├── shared/
│   │   ├── data-table.tsx        # Bảng dữ liệu tái sử dụng
│   │   ├── stats-card.tsx        # Card thống kê
│   │   ├── page-header.tsx       # Header trang
│   │   └── status-badge.tsx      # Badge trạng thái
│   └── ui/                       # Shadcn/UI components
│
├── stores/
│   ├── auth-store.ts             # Zustand - Authentication
│   ├── cart-store.ts             # Zustand - Giỏ hàng
│   └── ui-store.ts               # Zustand - UI state
│
├── hooks/
│   ├── use-queries.ts            # React Query hooks
│   └── use-mobile.ts             # Responsive hook
│
├── lib/
│   ├── api-client.ts             # Axios instance + interceptors
│   ├── api/
│   │   ├── products.ts           # Product API
│   │   ├── orders.ts             # Order API
│   │   ├── customers.ts          # Customer API
│   │   ├── promotions.ts         # Promotion API
│   │   ├── shipping.ts           # Shipping API
│   │   ├── users.ts              # User API
│   │   └── dashboard.ts          # Dashboard API
│   ├── format.ts                 # Tiện ích format (tiền, ngày, số)
│   ├── mock-data.ts              # Dữ liệu mock cho development
│   ├── validations.ts            # Zod schemas
│   └── utils.ts                  # Utility functions
│
├── providers/
│   └── query-provider.tsx        # React Query Provider
│
└── types/
    └── index.ts                  # TypeScript interfaces
```

## 🚀 Modules chức năng

### 1. Dashboard (`/admin`)
- Thống kê tổng quan: doanh thu, đơn hàng, khách hàng, sản phẩm
- Biểu đồ doanh thu theo tháng
- Top sản phẩm bán chạy
- Đơn hàng gần đây

### 2. Quản lý sản phẩm (`/admin/products`)
- CRUD sản phẩm với form validation (React Hook Form + Zod)
- Quản lý biến thể (variants), SKU, barcode
- Trạng thái: Hoạt động / Nháp / Lưu trữ
- Danh mục sản phẩm

### 3. Quản lý đơn hàng (`/admin/orders`)
- Danh sách đơn hàng với tìm kiếm, phân trang
- Cập nhật trạng thái đơn: Chờ → Xác nhận → Xử lý → Giao → Hoàn thành
- Theo dõi thanh toán & vận chuyển

### 4. Quản lý khách hàng (`/admin/customers`)
- Thông tin khách hàng, lịch sử mua hàng
- Tổng chi tiêu, số đơn hàng
- Quản lý địa chỉ giao hàng

### 5. Khuyến mãi (`/admin/promotions`)
- Mã giảm giá: phần trăm, cố định, miễn phí ship, mua X tặng Y
- Giới hạn sử dụng, đơn tối thiểu, giảm tối đa
- Theo dõi lượt sử dụng

### 6. Vận chuyển (`/admin/shipping`)
- Phương thức vận chuyển: GHTK, GHN, Grab Express
- Phí vận chuyển, thời gian giao hàng ước tính
- Tracking đơn hàng

### 7. Quản lý người dùng (`/admin/users`)
- Phân quyền: Admin / Manager / Staff
- CRUD tài khoản nhân sự

### 8. Báo cáo (`/admin/reports`)
- Thống kê doanh thu, đơn hàng, sản phẩm
- Biểu đồ doanh thu theo tháng

### 9. Thông báo (`/admin/notifications`)
- Thông báo đơn hàng mới, hết hàng, giao thành công
- Phân loại: Info / Success / Warning / Error

### 10. Cài đặt (`/admin/settings`)
- Thông tin cửa hàng
- Cấu hình SEO (Meta Title, Description)

## ⚡ Bắt đầu

### Yêu cầu
- **Node.js** >= 18
- **npm** >= 9

### Cài đặt

```bash
# Clone repository
git clone https://github.com/bachlinh010197/reactjs-nextjs.git
cd reactjs-nextjs

# Cài đặt dependencies
npm install

# Chạy development server
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000) để xem kết quả.

### Tài khoản demo

| Email | Vai trò |
|---|---|
| `admin@ecommerce.vn` | Admin |
| `manager@ecommerce.vn` | Manager |
| `staff@ecommerce.vn` | Staff |

> Mật khẩu: nhập bất kỳ (tối thiểu 6 ký tự)

### Scripts

```bash
npm run dev       # Development server
npm run build     # Production build
npm run start     # Production server
npm run lint      # ESLint
```

## 🔧 Biến môi trường

Tạo file `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXTAUTH_SECRET=your-secret-key
NEXTAUTH_URL=http://localhost:3000
```

## 📄 License

MIT
