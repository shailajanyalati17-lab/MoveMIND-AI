import { Router, Response } from 'express';
import { db } from '../db.js';
import { authenticateToken, AuthenticatedRequest } from '../middleware/auth.js';

const router = Router();

// GET /api/dashboard
router.get('/', authenticateToken, (req: AuthenticatedRequest, res: Response) => {
  const metrics = db.getDashboardMetrics();
  const recentDeliveries = db.getDeliveries().slice(0, 5);
  const activeVehiclesList = db.getVehicles().filter(v => v.status === 'In Transit');
  const notifications = db.getNotifications().slice(0, 4);

  return res.json({
    metrics,
    recentDeliveries,
    activeVehiclesList,
    notifications
  });
});

export default router;
