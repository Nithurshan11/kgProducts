import dotenv from 'dotenv';
import pg from 'pg';

dotenv.config();

const { Pool } = pg;

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl:
    process.env.DATABASE_URL && process.env.DATABASE_URL.includes('supabase.co')
      ? { rejectUnauthorized: false }
      : undefined
});

const defaultAdmin = {
  id: 'admin-1',
  email: 'admin@kgproduct.com',
  name: 'KG Product Admin',
  password: 'admin123',
  address: '123 Wholesale Market, Main Street',
  phone: '+1234567890',
  role: 'admin'
};

const defaultProducts = [
  {
    id: 'prod-1',
    name: 'Pure Coconut Oil',
    description:
      '100% pure, cold-pressed coconut oil extracted from fresh coconuts. Perfect for cooking, baking, and cosmetic use. Wholesale bulk pricing.',
    price: 850,
    unit: 'liter',
    image:
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800',
    category: 'Oils',
    stock: 500
  },
  {
    id: 'prod-2',
    name: 'Premium Sea Salt',
    description:
      'Natural, unrefined sea salt harvested from pristine waters. Rich in trace minerals. Ideal for culinary professionals and food manufacturing.',
    price: 120,
    unit: 'kg',
    image:
      'https://images.unsplash.com/photo-1518110925495-5eb42e523978?auto=format&fit=crop&q=80&w=800',
    category: 'Spices & Seasonings',
    stock: 1000
  },
  {
    id: 'prod-3',
    name: 'Red Chili Powder',
    description:
      'Vibrant, pure ground red chili powder with a robust heat profile. Sourced directly from premium farms. No artificial colors added.',
    price: 650,
    unit: 'kg',
    image:
      'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=800',
    category: 'Spices & Seasonings',
    stock: 300
  }
];

export function mapUser(row) {
  return {
    id: row.id,
    email: row.email,
    name: row.name,
    address: row.address,
    phone: row.phone,
    role: row.role,
    createdAt: row.created_at instanceof Date ? row.created_at.toISOString() : row.created_at
  };
}

export function mapProduct(row) {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    price: Number(row.price),
    unit: row.unit,
    image: row.image,
    category: row.category,
    stock: row.stock
  };
}

export function mapPayment(row) {
  return {
    id: row.id,
    orderId: row.order_id,
    userId: row.user_id,
    userName: row.user_name,
    amount: Number(row.amount),
    method: row.method,
    status: row.status,
    createdAt: row.created_at instanceof Date ? row.created_at.toISOString() : row.created_at
  };
}

export async function fetchOrders(userId) {
  const params = [];
  let whereClause = '';

  if (userId) {
    params.push(userId);
    whereClause = 'WHERE o.user_id = $1';
  }

  const result = await pool.query(
    `SELECT
       o.id,
       o.user_id,
       o.user_name,
       o.total_amount,
       o.status,
       o.shipping_address,
       o.phone,
       o.payment_status,
       o.created_at,
       COALESCE(
         JSON_AGG(
           JSON_BUILD_OBJECT(
             'productId', oi.product_id,
             'productName', oi.product_name,
             'quantity', oi.quantity,
             'price', oi.price,
             'unit', oi.unit
           )
         ) FILTER (WHERE oi.id IS NOT NULL),
         '[]'::json
       ) AS items
     FROM orders o
     LEFT JOIN order_items oi ON oi.order_id = o.id
     ${whereClause}
     GROUP BY o.id
     ORDER BY o.created_at DESC`,
    params
  );

  return result.rows.map((row) => ({
    id: row.id,
    userId: row.user_id,
    userName: row.user_name,
    items: row.items.map((item) => ({
      ...item,
      price: Number(item.price)
    })),
    totalAmount: Number(row.total_amount),
    status: row.status,
    shippingAddress: row.shipping_address,
    phone: row.phone,
    createdAt: row.created_at instanceof Date ? row.created_at.toISOString() : row.created_at,
    paymentStatus: row.payment_status
  }));
}

async function seedDefaults() {
  const client = await pool.connect();

  try {
    const userCount = await client.query('SELECT COUNT(*)::int AS count FROM users');
    if (userCount.rows[0].count === 0) {
      await client.query(
        `INSERT INTO users (id, email, name, password, address, phone, role)
         VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [
          defaultAdmin.id,
          defaultAdmin.email,
          defaultAdmin.name,
          defaultAdmin.password,
          defaultAdmin.address,
          defaultAdmin.phone,
          defaultAdmin.role
        ]
      );
    }

    const productCount = await client.query('SELECT COUNT(*)::int AS count FROM products');
    if (productCount.rows[0].count === 0) {
      for (const product of defaultProducts) {
        await client.query(
          `INSERT INTO products (id, name, description, price, unit, image, category, stock)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
          [
            product.id,
            product.name,
            product.description,
            product.price,
            product.unit,
            product.image,
            product.category,
            product.stock
          ]
        );
      }
    }
  } finally {
    client.release();
  }
}

export async function initializeDatabase() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      password TEXT NOT NULL,
      address TEXT NOT NULL,
      phone TEXT NOT NULL,
      role TEXT NOT NULL CHECK (role IN ('user', 'admin')),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
      unit TEXT NOT NULL,
      image TEXT NOT NULL,
      category TEXT NOT NULL,
      stock INTEGER NOT NULL CHECK (stock >= 0)
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      user_name TEXT NOT NULL,
      total_amount NUMERIC(10, 2) NOT NULL CHECK (total_amount >= 0),
      status TEXT NOT NULL CHECK (status IN ('pending', 'confirmed', 'shipped', 'delivered', 'cancelled')),
      shipping_address TEXT NOT NULL,
      phone TEXT NOT NULL,
      payment_status TEXT NOT NULL CHECK (payment_status IN ('pending', 'paid')),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS order_items (
      id BIGSERIAL PRIMARY KEY,
      order_id TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
      product_id TEXT NOT NULL REFERENCES products(id),
      product_name TEXT NOT NULL,
      quantity INTEGER NOT NULL CHECK (quantity > 0),
      price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
      unit TEXT NOT NULL
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS payments (
      id TEXT PRIMARY KEY,
      order_id TEXT NOT NULL UNIQUE REFERENCES orders(id) ON DELETE CASCADE,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      user_name TEXT NOT NULL,
      amount NUMERIC(10, 2) NOT NULL CHECK (amount >= 0),
      method TEXT NOT NULL CHECK (method IN ('cash_on_delivery', 'bank_transfer', 'simulated_card')),
      status TEXT NOT NULL CHECK (status IN ('completed', 'pending', 'failed')),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await seedDefaults();
}
