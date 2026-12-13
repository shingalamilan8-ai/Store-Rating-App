import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';

dotenv.config();

import pool from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import userRoutes from './routes/userRoutes.js';
import ownerRoutes from './routes/ownerRoutes.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

const app = express();

// ---------- Global middleware ----------
app.use(cors());                       // allow React dev server (localhost:5173) to call us
app.use(express.json());               // parse JSON request bodies
app.use(morgan('dev'));                // pretty request logs in terminal

// ---------- Health check ----------
app.get('/', (req, res) => {
  res.json({ status: 'ok', service: 'Store Rating API' });
});

// ---------- Routes ----------
app.use('/api/auth',  authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/user',  userRoutes);
app.use('/api/owner', ownerRoutes);

// ---------- 404 + error handler (MUST be last) ----------
app.use(notFound);
app.use(errorHandler);

// ---------- Boot ----------
const PORT = process.env.PORT || 5000;

const start = async () => {
  try {
    // Fail fast if DB isn't reachable
    await pool.query('SELECT 1');
    console.log('✅ Database connected');

    app.listen(PORT, () => {
      console.log(`🚀 Server listening on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('❌ Failed to start server:', err.message);
    process.exit(1);
  }
};

start();