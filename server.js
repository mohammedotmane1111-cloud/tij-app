import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import Database from './db/database.js';
import customerRoutes from './routes/customers.js';
import supplierRoutes from './routes/suppliers.js';
import transactionRoutes from './routes/transactions.js';
import paymentRoutes from './routes/payments.js';
import reportRoutes from './routes/reports.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Initialize Database
const db = new Database(process.env.DB_PATH || './data/wholesale.db');
db.initialize();

// API Routes
app.use('/api/customers', customerRoutes(db));
app.use('/api/suppliers', supplierRoutes(db));
app.use('/api/transactions', transactionRoutes(db));
app.use('/api/payments', paymentRoutes(db));
app.use('/api/reports', reportRoutes(db));

// Home Route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log('📦 Wholesale Trading App - تجارة بالجملة');
});

export default app;
