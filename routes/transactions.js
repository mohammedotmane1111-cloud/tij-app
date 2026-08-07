import express from 'express';

export default function(db) {
  const router = express.Router();

  // Get all transactions
  router.get('/', async (req, res) => {
    try {
      const transactions = await db.all(
        'SELECT * FROM transactions ORDER BY transaction_date DESC'
      );
      res.json(transactions);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // Get transactions for customer
  router.get('/customer/:id', async (req, res) => {
    try {
      const transactions = await db.all(
        'SELECT * FROM transactions WHERE customer_id = ? ORDER BY transaction_date DESC',
        [req.params.id]
      );
      res.json(transactions);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // Create transaction
  router.post('/', async (req, res) => {
    const { customer_id, supplier_id, type, quantity, price, description } = req.body;
    const total_amount = quantity * price;
    try {
      const result = await db.run(
        'INSERT INTO transactions (customer_id, supplier_id, type, quantity, price, total_amount, description) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [customer_id, supplier_id, type, quantity, price, total_amount, description]
      );
      
      // Update customer balance
      if (customer_id) {
        await db.run(
          'UPDATE customers SET balance = balance + ?, total_purchases = total_purchases + ? WHERE id = ?',
          [total_amount, total_amount, customer_id]
        );
      }

      res.json({ id: result.id, message: 'Transaction added successfully' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  return router;
}
