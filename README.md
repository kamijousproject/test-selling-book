# 📚 BookShop - ร้านหนังสือออนไลน์

เว็บไซต์ขายหนังสือออนไลน์ที่สร้างด้วย Next.js, Tailwind CSS และ PostgreSQL

## ✨ Features

- 🏠 หน้าแรกพร้อมหนังสือแนะนำ
- 📖 รายการหนังสือพร้อมระบบค้นหาและกรอง
- 🛒 ระบบตะกร้าสินค้า (Cart)
- 👤 ระบบสมัครสมาชิก/เข้าสู่ระบบ
- 🔧 Admin Dashboard สำหรับจัดการหนังสือ
- 📂 จัดการหมวดหมู่
- 📦 จัดการคำสั่งซื้อ

## 🛠️ Tech Stack

- **Frontend:** Next.js 16, React 19, Tailwind CSS
- **Backend:** Next.js API Routes
- **Database:** PostgreSQL + Prisma ORM
- **State Management:** Zustand
- **Icons:** Lucide React

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database

### Installation

1. Clone the repository และติดตั้ง dependencies:
```bash
npm install
```

2. สร้างไฟล์ `.env` และตั้งค่า database:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/bookshop?schema=public"
JWT_SECRET="your-secret-key-change-in-production"
```

3. Push schema ไปยัง database:
```bash
npm run db:push
```

4. Seed ข้อมูลตัวอย่าง:
```bash
npm run db:seed
```

5. รัน development server:
```bash
npm run dev
```

เปิด [http://localhost:3000](http://localhost:3000) ในเบราว์เซอร์

## 📝 Available Scripts

- `npm run dev` - รัน development server
- `npm run build` - Build สำหรับ production
- `npm run start` - รัน production server
- `npm run db:push` - Push Prisma schema ไปยัง database
- `npm run db:seed` - Seed ข้อมูลตัวอย่าง
- `npm run db:studio` - เปิด Prisma Studio

## 👤 Test Accounts

หลังจาก seed ข้อมูล:

- **Admin:** admin@bookshop.com / admin123
- **User:** user@bookshop.com / user123

## 📁 Project Structure

```
src/
├── app/                 # Next.js App Router
│   ├── admin/          # Admin Dashboard
│   ├── api/            # API Routes
│   ├── books/          # หน้าหนังสือ
│   ├── cart/           # หน้าตะกร้า
│   ├── categories/     # หน้าหมวดหมู่
│   ├── login/          # หน้าเข้าสู่ระบบ
│   └── register/       # หน้าสมัครสมาชิก
├── components/         # React Components
├── lib/                # Utilities (Prisma, Auth)
└── store/              # Zustand Store
```

---

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
# test-selling-book
