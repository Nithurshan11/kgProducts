# KG Products

This project now has:

- A Vite React frontend
- An Express backend
- PostgreSQL persistence for users, products, orders, order items, and payments

## Environment

Copy `.env.example` to `.env` and update the database connection:

```env
PORT=4000
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/kg_products
VITE_API_BASE_URL=http://localhost:4000/api
```

## PostgreSQL

Create a PostgreSQL database named `kg_products` first. The backend initializes tables and seeds:

- Admin user: `admin@kgproduct.com` / `admin123`
- Default products for the storefront

## Install

```bash
npm install
```

## Run

Start the backend:

```bash
npm run dev:server
```

Start the frontend in a second terminal:

```bash
npm run dev:client
```

The frontend runs on Vite and proxies `/api` requests to `http://localhost:4000`.

## Build

```bash
npm run build
```
