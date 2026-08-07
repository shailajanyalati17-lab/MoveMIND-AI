import { Router, Response } from 'express';
import { db } from '../db.js';
import { authenticateToken, AuthenticatedRequest } from '../middleware/auth.js';

const router = Router();

// GET /api/notifications
router.get('/', authenticateToken, (req: AuthenticatedRequest, res: Response) => {
  return res.json(db.getNotifications());
});

// POST /api/notifications
router.post('/', authenticateToken, (req: AuthenticatedRequest, res: Response) => {
  const { title, message, type, severity } = req.body;
  if (!title || !message) {
    return res.status(400).json({ error: 'Title and message are required' });
  }
  const newNotif = db.addNotification({
    title,
    message,
    type: type || 'maintenance',
    severity: severity || 'critical'
  });
  return res.status(201).json(newNotif);
});

// PUT /api/notifications/:id/read
router.put('/:id/read', authenticateToken, (req: AuthenticatedRequest, res: Response) => {
  const { id } = req.params;
  const updated = db.markNotificationRead(id);
  if (!updated) {
    return res.status(404).json({ error: 'Notification not found' });
  }
  return res.json(updated);
});

export default router;
