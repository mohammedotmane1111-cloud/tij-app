import express from 'express';

export default function(db) {
  const router = express.Router();

  // Get all customers
  router.get('/', async (req, res) => {
    try {
      const customers = await db.all(
        'SELECT * FROM customers ORDER BY created_at DESC'
      );
      res.json(customers);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // Get customer by ID
  router.get('/:id', async (req, res) => {
    try {
      const customer = await db.get(
        'SELECT * FROM customers WHERE id = ?',
        [req.params.id]
      );
      if (!customer) {
        return res.status(404).json({ error: 'Customer not found' });
      }
      res.json(customer);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // Create customer
  router.post('/', async (req, res) => {
    const { name, phone, email, address, city, credit_limit } = req.body;
    try {
      const result = await db.run(
        'INSERT INTO customers (name, phone, email, address, city, credit_limit) VALUES (?, ?, ?, ?, ?, ?)',
        [name, phone, email, address, city, credit_limit || 0]
      );
      res.json({ id: result.id, message: 'Customer added successfully' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // Update customer
  router.put('/:id', async (req, res) => {
    const { name, phone, email, address, city, credit_limit } = req.body;
    try {
      await db.run(
        'UPDATE customers SET name=?, phone=?, email=?, address=?, city=?, credit_limit=?, updated_at=CURRENT_TIMESTAMP WHERE id=?',
        [name, phone, email, address, city, credit_limit, req.params.id]
      );
      res.json({ message: 'Customer updated successfully' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // Delete customer
  router.delete('/:id', async (req, res) => {
    try {
      await db.run('DELETE FROM customers WHERE id = ?', [req.params.id]);
      res.json({ message: 'Customer deleted successfully' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  return router;
}
