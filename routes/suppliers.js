import express from 'express';

export default function(db) {
  const router = express.Router();

  // Get all suppliers
  router.get('/', async (req, res) => {
    try {
      const suppliers = await db.all(
        'SELECT * FROM suppliers ORDER BY created_at DESC'
      );
      res.json(suppliers);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // Get supplier by ID
  router.get('/:id', async (req, res) => {
    try {
      const supplier = await db.get(
        'SELECT * FROM suppliers WHERE id = ?',
        [req.params.id]
      );
      if (!supplier) {
        return res.status(404).json({ error: 'Supplier not found' });
      }
      res.json(supplier);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // Create supplier
  router.post('/', async (req, res) => {
    const { name, phone, email, address } = req.body;
    try {
      const result = await db.run(
        'INSERT INTO suppliers (name, phone, email, address) VALUES (?, ?, ?, ?)',
        [name, phone, email, address]
      );
      res.json({ id: result.id, message: 'Supplier added successfully' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // Update supplier
  router.put('/:id', async (req, res) => {
    const { name, phone, email, address } = req.body;
    try {
      await db.run(
        'UPDATE suppliers SET name=?, phone=?, email=?, address=?, updated_at=CURRENT_TIMESTAMP WHERE id=?',
        [name, phone, email, address, req.params.id]
      );
      res.json({ message: 'Supplier updated successfully' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // Delete supplier
  router.delete('/:id', async (req, res) => {
    try {
      await db.run('DELETE FROM suppliers WHERE id = ?', [req.params.id]);
      res.json({ message: 'Supplier deleted successfully' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  return router;
}
