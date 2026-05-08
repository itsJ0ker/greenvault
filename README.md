# GREENVAULT: Modern Cannabis Operations Platform

GREENVAULT is a high-performance, enterprise-grade dispensary management system built with Next.js 15 and Google Sheets as a pseudo-relational database.

## 🚀 Key Features
- **Real-time Inventory**: Batch tracking, stock movement logs, and strain management.
- **Fast-Billing POS**: High-speed checkout with keyboard/barcode support.
- **Elite Analytics**: Revenue trends, inventory valuation, and stock alerts.
- **Secure RBAC**: Role-based access control with NextAuth.
- **Cyberpunk UI**: A visually stunning, premium dark-mode interface.
- **Global Export**: Professional PDF invoices and Excel reports.

## 🛠 Tech Stack
- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: TailwindCSS, Framer Motion, shadcn/ui
- **Database**: Google Sheets API (SheetsService)
- **Auth**: NextAuth.js (v5 Beta)
- **Charts**: Recharts

## 📋 Google API Setup Guide
1. Go to [Google Cloud Console](https://console.cloud.google.com/).
2. Create a new project named "GREENVAULT".
3. Enable **Google Sheets API** and **Google Drive API**.
4. Go to **Credentials** -> **Create Credentials** -> **Service Account**.
5. Create a service account and download the **JSON Key file**.
6. Open your Google Sheet and share it with the service account email (found in the JSON key).
7. Copy the Spreadsheet ID from the URL: `https://docs.google.com/spreadsheets/d/[SPREADSHEET_ID]/edit`.

## ⚙️ Environment Variables
Create a `.env.local` file with:
```env
GOOGLE_SERVICE_ACCOUNT_EMAIL=your-service-account@project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
GOOGLE_SHEET_ID=your-spreadsheet-id
NEXTAUTH_SECRET=generate-a-long-random-string
NEXTAUTH_URL=http://localhost:3000
```

## 🚀 Getting Started
1. Install dependencies: `npm install`
2. Run development server: `npm run dev`
3. Initialize dummy data (Optional): Navigate to `/dashboard` (The system will check for empty sheets).

## 📊 Database Architecture (Sheets)
The system expects the following sheet names:
- `USERS`: id, name, email, role, password_hash, last_login, created_at, status
- `INVENTORY`: id, sku, barcode, strain_name, category, thc_percent, cbd_percent, supplier, batch_number, purchase_cost, selling_price, stock_quantity, unit, min_stock, location, image_url, expiry_date, notes, created_at, updated_at
- `SALES`: sale_id, invoice_number, customer_id, cashier_id, items_json, subtotal, discount, tax, total, payment_type, payment_status, notes, created_at
- `CUSTOMERS`: customer_id, full_name, phone, email, total_orders, total_spent, loyalty_points, favorite_products, tags, last_purchase, created_at
- `INVENTORY_LOGS`: log_id, product_id, action, quantity_before, quantity_after, user_id, reason, timestamp

## 🔒 Security
- CSRF Protection enabled via Next.js.
- Input validation using Zod.
- Password hashing with Bcrypt.
- Middleware-based route protection.

---
Designed and Engineered by GreenVault Systems.
