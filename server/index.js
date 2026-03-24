import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import {
  fetchOrders,
  initializeDatabase,
  mapPayment,
  mapProduct,
  mapUser,
  pool
} from './db.js';

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 4000);

app.use(cors());
app.use(express.json());

function createId(prefix) {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
}

function handleError(res, error) {
  console.error(error);
  res.status(500).json({ message: 'Internal server error' });
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.get('/api/users', async (_req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, email, name, address, phone, role, created_at FROM users ORDER BY created_at ASC'
    );
    res.json(result.rows.map(mapUser));
  } catch (error) {
    handleError(res, error);
  }
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body ?? {};

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  try {
    const result = await pool.query(
      `SELECT id, email, name, password, address, phone, role, created_at
       FROM users
       WHERE email = $1`,
      [email]
    );
    const user = result.rows[0];

    if (!user || user.password !== password) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    res.json(mapUser(user));
  } catch (error) {
    handleError(res, error);
  }
});

app.post('/api/auth/register', async (req, res) => {
  const { name, email, password, address, phone } = req.body ?? {};

  if (!name || !email || !password || !address || !phone) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  try {
    const existing = await pool.query('SELECT 1 FROM users WHERE email = $1', [email]);
    if (existing.rowCount) {
      return res.status(409).json({ message: 'Email already exists' });
    }

    const result = await pool.query(
      `INSERT INTO users (id, email, name, password, address, phone, role)
       VALUES ($1, $2, $3, $4, $5, $6, 'user')
       RETURNING id, email, name, address, phone, role, created_at`,
      [createId('user'), email, name, password, address, phone]
    );

    res.status(201).json(mapUser(result.rows[0]));
  } catch (error) {
    handleError(res, error);
  }
});

app.patch('/api/users/:id', async (req, res) => {
  const { id } = req.params;
  const { name, address, phone } = req.body ?? {};

  if (!name || !address || !phone) {
    return res.status(400).json({ message: 'Name, address, and phone are required' });
  }

  try {
    const result = await pool.query(
      `UPDATE users
       SET name = $2, address = $3, phone = $4
       WHERE id = $1
       RETURNING id, email, name, address, phone, role, created_at`,
      [id, name, address, phone]
    );

    if (!result.rowCount) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(mapUser(result.rows[0]));
  } catch (error) {
    handleError(res, error);
  }
});

app.get('/api/products', async (_req, res) => {
  try {
    const result = await pool.query('SELECT * FROM products ORDER BY name ASC');
    res.json(result.rows.map(mapProduct));
  } catch (error) {
    handleError(res, error);
  }
});

app.post('/api/products', async (req, res) => {
  const { name, description, price, unit, image, category, stock } = req.body ?? {};

  if (!name || !description || price == null || !unit || !image || !category || stock == null) {
    return res.status(400).json({ message: 'All product fields are required' });
  }

  try {
    const result = await pool.query(
      `INSERT INTO products (id, name, description, price, unit, image, category, stock)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
      [createId('prod'), name, description, Number(price), unit, image, category, Number(stock)]
    );

    res.status(201).json(mapProduct(result.rows[0]));
  } catch (error) {
    handleError(res, error);
  }
});

app.put('/api/products/:id', async (req, res) => {
  const { id } = req.params;
  const { name, description, price, unit, image, category, stock } = req.body ?? {};

  if (!name || !description || price == null || !unit || !image || !category || stock == null) {
    return res.status(400).json({ message: 'All product fields are required' });
  }

  try {
    const result = await pool.query(
      `UPDATE products
       SET name = $2, description = $3, price = $4, unit = $5, image = $6, category = $7, stock = $8
       WHERE id = $1
       RETURNING *`,
      [id, name, description, Number(price), unit, image, category, Number(stock)]
    );

    if (!result.rowCount) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(mapProduct(result.rows[0]));
  } catch (error) {
    handleError(res, error);
  }
});

app.delete('/api/products/:id', async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM products WHERE id = $1', [req.params.id]);

    if (!result.rowCount) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.status(204).send();
  } catch (error) {
    handleError(res, error);
  }
});

app.get('/api/orders', async (req, res) => {
  try {
    res.json(await fetchOrders(req.query.userId));
  } catch (error) {
    handleError(res, error);
  }
});

app.post('/api/orders', async (req, res) => {
  const { userId, userName, items, totalAmount, shippingAddress, phone, paymentMethod } = req.body ?? {};

  if (!userId || !userName || !Array.isArray(items) || items.length === 0 || totalAmount == null || !shippingAddress || !phone || !paymentMethod) {
    return res.status(400).json({ message: 'Order details are incomplete' });
  }

  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    for (const item of items) {
      const stockResult = await client.query(
        'SELECT stock FROM products WHERE id = $1 FOR UPDATE',
        [item.productId]
      );

      if (!stockResult.rowCount) {
        await client.query('ROLLBACK');
        return res.status(404).json({ message: `Product ${item.productId} not found` });
      }

      if (stockResult.rows[0].stock < item.quantity) {
        await client.query('ROLLBACK');
        return res.status(400).json({ message: `Insufficient stock for ${item.productName}` });
      }
    }

    const orderId = createId('ord');
    const paymentId = createId('pay');
    const paymentStatus = paymentMethod === 'cash_on_delivery' ? 'pending' : 'paid';
    const paymentRecordStatus = paymentMethod === 'cash_on_delivery' ? 'pending' : 'completed';

    await client.query(
      `INSERT INTO orders (id, user_id, user_name, total_amount, status, shipping_address, phone, payment_status)
       VALUES ($1, $2, $3, $4, 'pending', $5, $6, $7)`,
      [orderId, userId, userName, Number(totalAmount), shippingAddress, phone, paymentStatus]
    );

    for (const item of items) {
      await client.query(
        `INSERT INTO order_items (order_id, product_id, product_name, quantity, price, unit)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [orderId, item.productId, item.productName, item.quantity, Number(item.price), item.unit]
      );
      await client.query('UPDATE products SET stock = stock - $2 WHERE id = $1', [
        item.productId,
        item.quantity
      ]);
    }

    await client.query(
      `INSERT INTO payments (id, order_id, user_id, user_name, amount, method, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [paymentId, orderId, userId, userName, Number(totalAmount), paymentMethod, paymentRecordStatus]
    );

    await client.query('COMMIT');

    const orders = await fetchOrders();
    res.status(201).json(orders.find((order) => order.id === orderId));
  } catch (error) {
    await client.query('ROLLBACK');
    handleError(res, error);
  } finally {
    client.release();
  }
});

app.patch('/api/orders/:id/status', async (req, res) => {
  const { id } = req.params;
  const { status } = req.body ?? {};

  if (!status) {
    return res.status(400).json({ message: 'Status is required' });
  }

  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    const result = await client.query(
      `UPDATE orders
       SET status = $2,
           payment_status = CASE
             WHEN $2 = 'delivered' AND payment_status = 'pending' THEN 'paid'
             ELSE payment_status
           END
       WHERE id = $1
       RETURNING id`,
      [id, status]
    );

    if (!result.rowCount) {
      await client.query('ROLLBACK');
      return res.status(404).json({ message: 'Order not found' });
    }

    if (status === 'delivered') {
      await client.query(
        `UPDATE payments
         SET status = CASE WHEN status = 'pending' THEN 'completed' ELSE status END
         WHERE order_id = $1`,
        [id]
      );
    }

    await client.query('COMMIT');

    const orders = await fetchOrders();
    res.json(orders.find((order) => order.id === id));
  } catch (error) {
    await client.query('ROLLBACK');
    handleError(res, error);
  } finally {
    client.release();
  }
});

app.get('/api/payments', async (req, res) => {
  try {
    const params = [];
    let query = 'SELECT * FROM payments';

    if (req.query.userId) {
      params.push(req.query.userId);
      query += ' WHERE user_id = $1';
    }

    query += ' ORDER BY created_at DESC';

    const result = await pool.query(query, params);
    res.json(result.rows.map(mapPayment));
  } catch (error) {
    handleError(res, error);
  }
});

initializeDatabase()
  .then(() => {
    app.listen(port, () => {
      console.log(`API server listening on port ${port}`);
    });
  })
  .catch((error) => {
    console.error('Failed to initialize database', error);
    process.exit(1);
  });
