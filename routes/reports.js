import express from 'express';

export default function(db) {
  const router = express.Router();

  // Get customer statement
  router.get('/customer/:id', async (req, res) => {
    try {
      const customer = await db.get(
        'SELECT * FROM customers WHERE id = ?',
        [req.params.id]
      );
      
      const transactions = await db.all(
        'SELECT * FROM transactions WHERE customer_id = ? ORDER BY transaction_date DESC',
        [req.params.id]
      );
      
      const payments = await db.all(
        'SELECT * FROM payments WHERE customer_id = ? ORDER BY payment_date DESC',
        [req.params.id]
      );

      res.json({
        customer,
        transactions,
        payments,
        summary: {
          total_debt: customer.balance,
          total_purchases: customer.total_purchases,
          total_payments: customer.total_payments
        }
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // Get supplier statement
  router.get('/supplier/:id', async (req, res) => {
    try {
      const supplier = await db.get(
        'SELECT * FROM suppliers WHERE id = ?',
        [req.params.id]
      );
      
      const transactions = await db.all(
        'SELECT * FROM transactions WHERE supplier_id = ? ORDER BY transaction_date DESC',
        [req.params.id]
      );
      
      const payments = await db.all(
        'SELECT * FROM payments WHERE supplier_id = ? ORDER BY payment_date DESC',
        [req.params.id]
      );

      res.json({
        supplier,
        transactions,
        payments
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  return router;
}
