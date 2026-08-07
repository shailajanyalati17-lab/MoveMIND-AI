import { User, UserRole, Vehicle, Delivery, NotificationItem, DashboardMetrics } from '../types.js';
import bcrypt from 'bcryptjs';

// Pre-seeded users with hashed passwords
const defaultHashedPassword = bcrypt.hashSync('password123', 10);

let users: User[] = [
  {
    id: 'user-manager',
    name: 'Marcus Vance',
    email: 'manager@movemind.ai',
    role: 'Fleet Manager',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'user-driver',
    name: 'Elena Rostova',
    email: 'driver@movemind.ai',
    role: 'Driver',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
  }
];

const userPasswords: Record<string, string> = {
  'manager@movemind.ai': defaultHashedPassword,
  'driver@movemind.ai': defaultHashedPassword
};

let vehicles: Vehicle[] = [
  {
    id: 'veh-101',
    vehicleNumber: 'MM-TRK-901',
    driverName: 'Elena Rostova',
    fuelType: 'EV',
    mileage: 3.2, // km/kWh
    capacity: 18.5,
    location: { lat: 17.4435, lng: 78.3772, city: 'Hyderabad - HITEC City' },
    status: 'In Transit',
    todaysTrips: 4,
    lastMaintenance: '2026-07-15',
    fuelLevel: 82,
    healthScore: 94,
    healthIssues: ['Optimal condition', 'Tire pressure standard']
  },
  {
    id: 'veh-102',
    vehicleNumber: 'MM-VAN-402',
    driverName: 'Carlos Mendez',
    fuelType: 'Hybrid',
    mileage: 14.5, // km/L
    capacity: 4.2,
    location: { lat: 17.4401, lng: 78.3489, city: 'Hyderabad - Gachibowli' },
    status: 'Available',
    todaysTrips: 6,
    lastMaintenance: '2026-07-28',
    fuelLevel: 95,
    healthScore: 88,
    healthIssues: ['Minor brake lining wear (15%)']
  },
  {
    id: 'veh-103',
    vehicleNumber: 'MM-SEMI-708',
    driverName: 'Devon Knight',
    fuelType: 'Diesel',
    mileage: 4.8,
    capacity: 26.0,
    location: { lat: 17.4399, lng: 78.4983, city: 'Secunderabad, TS' },
    status: 'In Transit',
    todaysTrips: 2,
    lastMaintenance: '2026-06-10',
    fuelLevel: 45,
    healthScore: 54, // Critical maintenance alert trigger
    healthIssues: ['Brake pad lining wear (82%)', 'Engine oil pressure low', 'Coolant temp warning']
  },
  {
    id: 'veh-104',
    vehicleNumber: 'MM-EV-110',
    driverName: 'Aisha Thorne',
    fuelType: 'EV',
    mileage: 3.8,
    capacity: 2.5,
    location: { lat: 17.2403, lng: 78.4294, city: 'Shamshabad (RGIA), TS' },
    status: 'Available',
    todaysTrips: 8,
    lastMaintenance: '2026-08-01',
    fuelLevel: 88,
    healthScore: 96,
    healthIssues: ['Battery cell balance normal']
  },
  {
    id: 'veh-105',
    vehicleNumber: 'MM-H2-500',
    driverName: 'Liam O\'Connor',
    fuelType: 'Hydrogen',
    mileage: 18.0,
    capacity: 12.0,
    location: { lat: 17.5280, lng: 78.2673, city: 'Patancheru, TS' },
    status: 'Maintenance',
    todaysTrips: 0,
    lastMaintenance: '2026-08-04',
    fuelLevel: 15,
    healthScore: 42, // Critical maintenance
    healthIssues: ['Hydrogen fuel cell valve pressure alert', 'Inverter over-temperature']
  },
  {
    id: 'veh-106',
    vehicleNumber: 'MM-VAN-412',
    driverName: 'Priya Sharma',
    fuelType: 'Petrol',
    mileage: 11.2,
    capacity: 3.5,
    location: { lat: 17.4849, lng: 78.4138, city: 'Hyderabad - Kukatpally' },
    status: 'In Transit',
    todaysTrips: 5,
    lastMaintenance: '2026-07-02',
    fuelLevel: 62,
    healthScore: 78,
    healthIssues: ['Front-left tire pressure low (26 PSI)']
  }
];

let deliveries: Delivery[] = [
  {
    id: 'del-801',
    trackingId: 'MM-LOG-98211',
    pickup: 'RGIA Shamshabad Air Cargo',
    destination: 'HITEC City Tech Park Depot',
    priority: 'Urgent',
    eta: '14:45 IST',
    status: 'In Transit',
    vehicleNumber: 'MM-TRK-901',
    driverName: 'Elena Rostova',
    cargoWeight: 8400,
    cargoType: 'Temperature-Controlled Pharma',
    createdAt: new Date().toISOString()
  },
  {
    id: 'del-802',
    trackingId: 'MM-LOG-98212',
    pickup: 'Patancheru Industrial Estate',
    destination: 'Secunderabad Goods Yard',
    priority: 'High',
    eta: '16:30 IST',
    status: 'In Transit',
    vehicleNumber: 'MM-SEMI-708',
    driverName: 'Devon Knight',
    cargoWeight: 19200,
    cargoType: 'Industrial Machinery',
    createdAt: new Date().toISOString()
  },
  {
    id: 'del-803',
    trackingId: 'MM-LOG-98213',
    pickup: 'Kukatpally Distribution Center',
    destination: 'Gachibowli Tech Zone',
    priority: 'Medium',
    eta: '12:15 IST',
    status: 'Delivered',
    vehicleNumber: 'MM-VAN-402',
    driverName: 'Carlos Mendez',
    cargoWeight: 1250,
    cargoType: 'Consumer Electronics',
    createdAt: new Date().toISOString()
  },
  {
    id: 'del-804',
    trackingId: 'MM-LOG-98214',
    pickup: 'Begumpet Express Hub',
    destination: 'Hyderabad City Center Depot',
    priority: 'Urgent',
    eta: '15:10 IST',
    status: 'In Transit',
    vehicleNumber: 'MM-VAN-412',
    driverName: 'Priya Sharma',
    cargoWeight: 2100,
    cargoType: 'Fresh Produce',
    createdAt: new Date().toISOString()
  },
  {
    id: 'del-805',
    trackingId: 'MM-LOG-98215',
    pickup: 'Cherlapally Industrial Zone',
    destination: 'Balanagar Warehouse',
    priority: 'Low',
    eta: '18:00 PST',
    status: 'Pending',
    cargoWeight: 6500,
    cargoType: 'Automotive Components',
    createdAt: new Date().toISOString()
  }
];

let notifications: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Severe Heavy Traffic Alert',
    message: 'I-80 Eastbound near Berkeley Bridge experiencing 42 min delay due to lane closure.',
    type: 'traffic',
    severity: 'critical',
    timestamp: '10 mins ago',
    read: false
  },
  {
    id: 'notif-2',
    title: 'Adverse Weather Advisory',
    message: 'Heavy fog and monsoon rain predicted along coastal Highway 1 from 16:00 PST.',
    type: 'weather',
    severity: 'warning',
    timestamp: '25 mins ago',
    read: false
  },
  {
    id: 'notif-3',
    title: 'Maintenance Reminder',
    message: 'Vehicle MM-H2-500 hydrogen pressure check due immediately before dispatch.',
    type: 'maintenance',
    severity: 'warning',
    timestamp: '1 hour ago',
    read: true
  },
  {
    id: 'notif-4',
    title: 'Route Optimization Suggested',
    message: 'AI recalculation saved 18.5 km and 22 kg CO2 for delivery MM-LOG-98211.',
    type: 'fuel',
    severity: 'info',
    timestamp: '2 hours ago',
    read: true
  }
];

// OTP Store
interface OtpEntry {
  code: string;
  expiresAt: number;
  metadata?: {
    name?: string;
    password?: string;
    role?: UserRole;
    isRegister?: boolean;
  };
}

const otps: Record<string, OtpEntry> = {};

export const db = {
  // OTPs
  saveOtp: (identifier: string, code: string, metadata?: OtpEntry['metadata']) => {
    const clean = identifier.trim().toLowerCase();
    otps[clean] = {
      code,
      expiresAt: Date.now() + 10 * 60 * 1000, // 10 minutes
      metadata
    };
  },
  getOtp: (identifier: string) => {
    const clean = identifier.trim().toLowerCase();
    const entry = otps[clean];
    if (!entry) return null;
    if (Date.now() > entry.expiresAt) {
      delete otps[clean];
      return null;
    }
    return entry;
  },
  verifyOtp: (identifier: string, code: string) => {
    const clean = identifier.trim().toLowerCase();
    const entry = otps[clean];
    if (!entry) return { valid: false, reason: 'OTP expired or not requested' };
    if (Date.now() > entry.expiresAt) {
      delete otps[clean];
      return { valid: false, reason: 'OTP has expired' };
    }
    if (entry.code !== code.trim()) {
      return { valid: false, reason: 'Invalid OTP code' };
    }
    delete otps[clean];
    return { valid: true, metadata: entry.metadata };
  },

  // Users
  // Users
  findUserByEmail: (email: string) => users.find(u => u.email.toLowerCase() === email.toLowerCase()),
  findUserById: (id: string) => users.find(u => u.id.toLowerCase() === id.toLowerCase()),
  findUserByIdentifier: (identifier: string) => {
    const clean = identifier.trim().toLowerCase();
    return users.find(u => 
      u.id.toLowerCase() === clean || 
      u.email.toLowerCase() === clean ||
      u.name.toLowerCase() === clean
    );
  },
  getUserPassword: (identifier: string) => {
    const clean = identifier.trim().toLowerCase();
    const user = users.find(u => 
      u.id.toLowerCase() === clean || 
      u.email.toLowerCase() === clean
    );
    if (!user) return userPasswords[clean];
    return userPasswords[user.email.toLowerCase()] || userPasswords[user.id.toLowerCase()];
  },
  createUser: (user: User, passwordHash: string) => {
    const existingIdx = users.findIndex(u => 
      u.email.toLowerCase() === user.email.toLowerCase() || 
      u.id.toLowerCase() === user.id.toLowerCase()
    );
    if (existingIdx !== -1) {
      users[existingIdx] = user;
    } else {
      users.push(user);
    }
    userPasswords[user.email.toLowerCase()] = passwordHash;
    userPasswords[user.id.toLowerCase()] = passwordHash;
    return user;
  },
  getAllUsers: () => users,

  // Vehicles
  getVehicles: () => vehicles,
  getVehicleById: (id: string) => vehicles.find(v => v.id === id),
  addVehicle: (vehicleData: Omit<Vehicle, 'id'>) => {
    const newVehicle: Vehicle = {
      ...vehicleData,
      id: `veh-${Date.now()}`
    };
    vehicles.unshift(newVehicle);
    return newVehicle;
  },
  updateVehicle: (id: string, updates: Partial<Vehicle>) => {
    const idx = vehicles.findIndex(v => v.id === id);
    if (idx === -1) return null;
    vehicles[idx] = { ...vehicles[idx], ...updates };
    return vehicles[idx];
  },
  deleteVehicle: (id: string) => {
    const initialLen = vehicles.length;
    vehicles = vehicles.filter(v => v.id !== id);
    return vehicles.length < initialLen;
  },

  // Deliveries
  getDeliveries: () => deliveries,
  addDelivery: (deliveryData: Omit<Delivery, 'id' | 'trackingId' | 'createdAt'>) => {
    const newDelivery: Delivery = {
      ...deliveryData,
      id: `del-${Date.now()}`,
      trackingId: `MM-LOG-${Math.floor(10000 + Math.random() * 90000)}`,
      createdAt: new Date().toISOString()
    };
    deliveries.unshift(newDelivery);
    return newDelivery;
  },
  updateDelivery: (id: string, updates: Partial<Delivery>) => {
    const idx = deliveries.findIndex(d => d.id === id);
    if (idx === -1) return null;
    deliveries[idx] = { ...deliveries[idx], ...updates };
    return deliveries[idx];
  },

  // Notifications
  getNotifications: () => notifications,
  addNotification: (notifData: Omit<NotificationItem, 'id' | 'timestamp' | 'read'>) => {
    const newNotif: NotificationItem = {
      ...notifData,
      id: `notif-${Date.now()}`,
      timestamp: 'Just now',
      read: false
    };
    notifications.unshift(newNotif);
    return newNotif;
  },
  markNotificationRead: (id: string) => {
    const n = notifications.find(x => x.id === id);
    if (n) n.read = true;
    return n;
  },
  clearNotifications: () => {
    notifications = [];
  },

  // Dashboard Summary
  getDashboardMetrics: (): DashboardMetrics => {
    const activeVehicles = vehicles.filter(v => v.status === 'In Transit').length;
    const availableDrivers = vehicles.filter(v => v.status === 'Available').length;
    
    return {
      activeVehicles,
      totalVehicles: vehicles.length,
      availableDrivers,
      totalDrivers: vehicles.length + 2,
      todaysDeliveries: deliveries.length,
      completedDeliveriesToday: deliveries.filter(d => d.status === 'Delivered').length,
      fuelUsageLiters: 482.4,
      deliverySuccessRate: 97.8,
      averageDelayMinutes: 8.4,
      weatherImpactStatus: 'Moderate Rain Warning (Hyderabad ORR)',
      trafficAlertsCount: notifications.filter(n => n.type === 'traffic' && !n.read).length,
      monthlyCarbonSavedKg: 1420.5
    };
  }
};
