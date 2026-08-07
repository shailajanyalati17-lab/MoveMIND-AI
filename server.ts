import express from 'express';
import path from 'path';
import cors from 'cors';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';

dotenv.config();

import authRoutes from './src/server/routes/auth.js';
import vehicleRoutes from './src/server/routes/vehicles.js';
import deliveryRoutes from './src/server/routes/deliveries.js';
import dashboardRoutes from './src/server/routes/dashboard.js';
import notificationRoutes from './src/server/routes/notifications.js';
import aiRoutes from './src/server/routes/ai.js';

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middlewares
  app.use(cors());
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', service: 'MoveMind AI Backend', timestamp: new Date().toISOString() });
  });

  // API Routes
  app.use('/api/auth', authRoutes);
  app.use('/api/vehicles', vehicleRoutes);
  app.use('/api/deliveries', deliveryRoutes);
  app.use('/api/dashboard', dashboardRoutes);
  app.use('/api/notifications', notificationRoutes);
  app.use('/api/ai', aiRoutes);
  app.use('/api/routes', aiRoutes); // Support POST /api/routes/optimize
  app.use('/api/traffic', aiRoutes); // Support POST /api/traffic/predict
  app.use('/api/delivery', aiRoutes); // Support POST /api/delivery/predict-delay
  app.use('/api/fleet', aiRoutes); // Support POST /api/fleet/fleet-optimize
  app.use('/api/fuel', aiRoutes); // Support POST /api/fuel/fuel-calculate
  app.use('/api/chat', aiRoutes); // Support POST /api/chat

  // Vite middleware in dev mode / static files in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 MoveMind AI Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch(err => {
  console.error('Failed to start server:', err);
});
