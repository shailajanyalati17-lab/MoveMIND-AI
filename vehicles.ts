import { Router, Response } from 'express';
import { db } from '../db.js';
import { authenticateToken, requireRoles, AuthenticatedRequest } from '../middleware/auth.js';
import { z } from 'zod';

const router = Router();

const VehicleSchema = z.object({
  vehicleNumber: z.string().min(3),
  driverName: z.string().min(2),
  fuelType: z.enum(['EV', 'Diesel', 'Petrol', 'Hybrid', 'Hydrogen']),
  mileage: z.number().positive(),
  capacity: z.number().positive(),
  location: z.object({
    lat: z.number(),
    lng: z.number(),
    city: z.string()
  }),
  status: z.enum(['In Transit', 'Available', 'Maintenance', 'Idle']),
  todaysTrips: z.number().nonnegative().optional().default(0),
  lastMaintenance: z.string().optional().default(new Date().toISOString().split('T')[0]),
  fuelLevel: z.number().min(0).max(100).optional().default(100)
});

// GET /api/vehicles
router.get('/', authenticateToken, (req: AuthenticatedRequest, res: Response) => {
  const vehicles = db.getVehicles();
  return res.json(vehicles);
});

// POST /api/vehicles (Fleet Manager)
router.post('/', authenticateToken, requireRoles('Fleet Manager'), (req: AuthenticatedRequest, res: Response) => {
  try {
    const parseResult = VehicleSchema.safeParse(req.body);
    if (!parseResult.success) {
      return res.status(400).json({ error: parseResult.error.issues[0].message });
    }

    const newVehicle = db.addVehicle(parseResult.data);
    return res.status(201).json(newVehicle);
  } catch (error: any) {
    return res.status(500).json({ error: 'Failed to add vehicle' });
  }
});

// PUT /api/vehicles/:id (Fleet Manager)
router.put('/:id', authenticateToken, requireRoles('Fleet Manager'), (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const existing = db.getVehicleById(id);
    if (!existing) {
      return res.status(404).json({ error: 'Vehicle not found' });
    }

    const updated = db.updateVehicle(id, req.body);
    return res.json(updated);
  } catch (error: any) {
    return res.status(500).json({ error: 'Failed to update vehicle' });
  }
});

// POST /api/vehicles/:id/telemetry (Update IoT telemetry / health score)
router.post('/:id/telemetry', authenticateToken, (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { healthScore, healthIssues, status, fuelLevel } = req.body;
    const existing = db.getVehicleById(id);
    if (!existing) {
      return res.status(404).json({ error: 'Vehicle not found' });
    }

    const updates: any = {};
    if (typeof healthScore === 'number') updates.healthScore = healthScore;
    if (Array.isArray(healthIssues)) updates.healthIssues = healthIssues;
    if (status) updates.status = status;
    if (typeof fuelLevel === 'number') updates.fuelLevel = fuelLevel;

    const updated = db.updateVehicle(id, updates);

    // Auto-create critical maintenance alert if healthScore drops below threshold (< 60)
    if (typeof healthScore === 'number' && healthScore < 60) {
      db.addNotification({
        title: `CRITICAL: Maintenance Drop (${existing.vehicleNumber})`,
        message: `Vehicle ${existing.vehicleNumber} health score dropped to ${healthScore}%. Issues: ${healthIssues?.join(', ') || 'Critical telemetry drop'}.`,
        type: 'maintenance',
        severity: 'critical'
      });
    }

    return res.json(updated);
  } catch (error: any) {
    return res.status(500).json({ error: 'Failed to record telemetry' });
  }
});

// DELETE /api/vehicles/:id (Fleet Manager)
router.delete('/:id', authenticateToken, requireRoles('Fleet Manager'), (req: AuthenticatedRequest, res: Response) => {
  const { id } = req.params;
  const success = db.deleteVehicle(id);
  if (!success) {
    return res.status(404).json({ error: 'Vehicle not found' });
  }
  return res.json({ message: 'Vehicle deleted successfully' });
});

export default router;
