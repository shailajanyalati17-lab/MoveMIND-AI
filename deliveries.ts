import { Router, Response } from 'express';
import { db } from '../db.js';
import { authenticateToken, AuthenticatedRequest } from '../middleware/auth.js';
import { z } from 'zod';

const router = Router();

const DeliverySchema = z.object({
  pickup: z.string().min(2),
  destination: z.string().min(2),
  priority: z.enum(['Low', 'Medium', 'High', 'Urgent']),
  eta: z.string().min(1),
  status: z.enum(['Pending', 'In Transit', 'Delivered', 'Delayed', 'Cancelled']).default('Pending'),
  vehicleNumber: z.string().optional(),
  driverName: z.string().optional(),
  cargoWeight: z.number().positive(),
  cargoType: z.string().min(2)
});

// GET /api/deliveries
router.get('/', authenticateToken, (req: AuthenticatedRequest, res: Response) => {
  return res.json(db.getDeliveries());
});

// POST /api/deliveries
router.post('/', authenticateToken, (req: AuthenticatedRequest, res: Response) => {
  try {
    const parseResult = DeliverySchema.safeParse(req.body);
    if (!parseResult.success) {
      return res.status(400).json({ error: parseResult.error.issues[0].message });
    }

    const created = db.addDelivery(parseResult.data);
    return res.status(201).json(created);
  } catch (error: any) {
    return res.status(500).json({ error: 'Failed to create delivery' });
  }
});

// PUT /api/deliveries/:id
router.put('/:id', authenticateToken, (req: AuthenticatedRequest, res: Response) => {
  const { id } = req.params;
  const updated = db.updateDelivery(id, req.body);
  if (!updated) {
    return res.status(404).json({ error: 'Delivery not found' });
  }
  return res.json(updated);
});

export default router;
