# Naser Stock Management

Free Stock Management software for Naser, built with **Next.js / React** and **MongoDB Atlas**, deployed on **Vercel**.

Live site: https://naser-stock.vercel.app

## Features
- Admin login and admin dashboard with stats
- Products CRUD with search
- Stock in / stock out with movement history
- Low stock alerts
- Categories CRUD
- Suppliers CRUD
- Sales / orders (recording a sale reduces stock)
- Reports: inventory value, cost value, sales, category report, top products
- Footer with Abu Bin Naser details

## Tech
- Next.js (App Router), React
- MongoDB Atlas (database: naser_stock; collections: products, categories, suppliers, orders, movements)
- Vercel hosting (free)

## Environment variables
Copy .env.example to .env.local and set MONGODB_URI, MONGODB_DB, ADMIN_EMAIL, ADMIN_PASSWORD and AUTH_SECRET. On Vercel, set the same variables in Project Settings > Environment Variables.

## Run locally
```bash
npm install
npm run dev
```

Built for Abu Bin Naser - https://github.com/abunaser81
