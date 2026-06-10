require('dotenv').config();

const requiredEnv = ['MONGODB_URI', 'JWT_SECRET'];
const missingEnv = requiredEnv.filter((key) => !process.env[key]);
if (missingEnv.length) {
  console.error(`❌ Missing required env vars: ${missingEnv.join(', ')}`);
  if (process.env.RENDER) {
    console.error('   Render: Dashboard → your service → Environment → add the missing variables.');
    console.error('   Required: MONGODB_URI, JWT_SECRET, CLIENT_URL (your frontend URL)');
  } else {
    console.error('   Local: copy backend/.env.example to backend/.env and fill in the values.');
  }
  process.exit(1);
}

const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const connectDB = require('./config/db');

const authRoutes = require('./routes/auth');
const taskRoutes = require('./routes/tasks');

const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:3000')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

const isDevLocalOrigin = (origin) => {
  try {
    const { hostname, port } = new URL(origin);
    if (port && port !== '3000') return false;
    if (hostname === 'localhost' || hostname === '127.0.0.1') return true;
    if (/^10\.\d+\.\d+\.\d+$/.test(hostname)) return true;
    if (/^192\.168\.\d+\.\d+$/.test(hostname)) return true;
    if (/^172\.(1[6-9]|2\d|3[01])\.\d+\.\d+$/.test(hostname)) return true;
    return false;
  } catch {
    return false;
  }
};

const isDev = process.env.NODE_ENV !== 'production';

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors({
  origin(origin, callback) {
    if (
      !origin ||
      allowedOrigins.includes(origin) ||
      (isDev && isDevLocalOrigin(origin))
    ) {
      callback(null, true);
      return;
    }
    callback(new Error(`CORS blocked for origin: ${origin}`));
  },
  credentials: true,
}));
app.use(express.json());
app.use(morgan('dev'));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
