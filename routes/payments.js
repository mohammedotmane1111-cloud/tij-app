import express from 'express';

export default function(db) {
  const router = express.Router();

  // Get all payments
  router.get('/', async (req, res) => {
    try {
      const payments = await db.all(
        'SELECT * FROM payments ORDER BY payment_date DESC'
      );
      res.json(payments);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // Get payments for customer
  router.get('/customer/:id', async (req, res) => {
    try {
      const payments = await db.all(
        'SELECT * FROM payments WHERE customer_id = ? ORDER BY payment_date DESC',
        [req.params.id]
      );
      res.json(payments);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // Create payment
  router.post('/', async (req, res) => {
    const { customer_id, supplier_id, amount, payment_method, receipt_image, notes } = req.body;
    try {
      const result = await db.run(
        'INSERT INTO payments (customer_id, supplier_id, amount, payment_method, receipt_image, notes) VALUES (?, ?, ?, ?, ?, ?)',
        [customer_id, supplier_id, amount, payment_method, receipt_image, notes]
      );

      // Update customer balance
      if (customer_id) {
        await db.run(
          'UPDATE customers SET balance = balance - ?, total_payments = total_payments + ? WHERE id = ?',
          [amount, amount, customer_id]
        );
      }

      res.json({ id: result.id, message: 'Payment recorded successfully' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  return router;
}
