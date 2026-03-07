# Airport Service Booking

Next.js app for airport transfer booking, payment (SSLCommerz), profile, and admin management.


https://github.com/user-attachments/assets/3c8ac6d9-e5a3-4916-aae1-4e3ed55cb3a0

## Features


- Booking flow with plan selection and trip details
- SSLCommerz payment initiation with success/fail/cancel handling
- Profile page with booking summary
- Admin dashboard to view and delete bookings
- MongoDB (direct driver) + Prisma client available

## Tech Stack
- Next.js 16 (App Router)
- React 19
- MongoDB
- Prisma Client
- Tailwind CSS v4

## Getting Started
```bash
npm install
npm run dev
```
Open `http://localhost:3000`.

## Environment Variables
Create `.env`:
```bash
DATABASE_URL="mongodb+srv://USER:PASSWORD@HOST/DBNAME"
SSLCOMMERZ_STORE_ID="your_store_id"
SSLCOMMERZ_STORE_PASS="your_store_pass"
SSLCOMMERZ_BASE_URL="https://sandbox.sslcommerz.com"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

## Scripts
```bash
npm run dev
npm run build
npm run start
```

## Admin
- Admin panel: `/admin`
- API: `GET /api/admin/bookings`, `DELETE /api/admin/bookings?bookingId=...`

## Booking & Payment
- Booking page: `/booking`
- Payment page: `/booking/payment`
- Payment callbacks:
  - `/api/payments/sslcommerz/success`
  - `/api/payments/sslcommerz/fail`
  - `/api/payments/sslcommerz/cancel`
  - `/api/payments/sslcommerz/ipn`

## Deployment Notes (Vercel)
- Set all environment variables on Vercel.
- Prisma client is generated on install via `postinstall`.
- If schema changes, run `prisma db push` against your production DB before deploying.
