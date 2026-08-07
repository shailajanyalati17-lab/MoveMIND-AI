export type UserRole = 'Admin' | 'Fleet Manager' | 'Driver';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  avatar?: string;
  department?: string;
  notificationPreferences?: {
    emailAlerts: boolean;
    smsAlerts: boolean;
    trafficWarnings: boolean;
    maintenanceReminders: boolean;
  };
}

export interface AuthResponse {
  token: string;
  user: User;
}

export type FuelType = 'EV' | 'Diesel' | 'Petrol' | 'Hybrid' | 'Hydrogen';
export type VehicleStatus = 'In Transit' | 'Available' | 'Maintenance' | 'Idle';

export interface Vehicle {
  id: string;
  vehicleNumber: string;
  driverName: string;
  fuelType: FuelType;
  mileage: number; // km/L or km/kWh
  capacity: number; // Tons
  location: {
    lat: number;
    lng: number;
    city: string;
  };
  status: VehicleStatus;
  todaysTrips: number;
  lastMaintenance: string;
  fuelLevel: number; // %
  healthScore?: number; // 0-100%
  healthIssues?: string[];
}

export type DeliveryPriority = 'Low' | 'Medium' | 'High' | 'Urgent';
export type DeliveryStatus = 'Pending' | 'In Transit' | 'Delivered' | 'Delayed' | 'Cancelled';

export interface Delivery {
  id: string;
  trackingId: string;
  pickup: string;
  destination: string;
  priority: DeliveryPriority;
  eta: string;
  status: DeliveryStatus;
  vehicleNumber?: string;
  driverName?: string;
  cargoWeight: number; // kg
  cargoType: string;
  createdAt: string;
}

export interface RouteOption {
  routeName: string;
  distanceKm: number;
  estimatedMinutes: number;
  fuelCostUsd: number;
  carbonEmissionsKg: number;
  trafficLevel: 'Low' | 'Moderate' | 'Heavy' | 'Severe';
  highlights: string[];
  waypoints: { name: string; lat: number; lng: number }[];
}

export interface RouteOptimizationResult {
  source: string;
  destination: string;
  vehicleType: string;
  priority: string;
  bestRoute: RouteOption;
  alternativeRoute: RouteOption;
  aiExplanation: string;
  weatherImpactNotes: string;
  safetyScore: number;
}

export interface TrafficPredictionResult {
  city: string;
  route: string;
  trafficLevel: 'Low' | 'Moderate' | 'Heavy' | 'Severe';
  trafficPercentage: number;
  riskScore: number; // 0-100
  suggestedTime: string;
  peakCongestionHours: string[];
  aiNotes: string;
  alternativeCorridors: string[];
}

export interface DelayPredictionResult {
  pickup: string;
  destination: string;
  vehicle: string;
  distanceKm: number;
  eta: string;
  delayProbability: number; // %
  delayReason: string;
  confidenceScore: number; // %
  mitigationTips: string[];
  weatherCondition: string;
}

export interface FleetOptimizationResult {
  vehicleReassignments: {
    vehicleNumber: string;
    suggestedTask: string;
    reasoning: string;
  }[];
  fuelSavingTips: string[];
  driverAllocations: {
    driverName: string;
    routeAssigned: string;
    efficiencyRating: string;
  }[];
  maintenanceReminders: {
    vehicleNumber: string;
    issue: string;
    urgency: 'Low' | 'Medium' | 'High';
  }[];
  overallEfficiencyBoost: string;
}

export interface FuelCalculationResult {
  totalFuelCost: number;
  cheapestRouteCost: number;
  fastestRouteCost: number;
  monthlySavings: number;
  carbonFootprintKg: number;
  recommendation: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'traffic' | 'accident' | 'maintenance' | 'fuel' | 'delay' | 'weather';
  severity: 'info' | 'warning' | 'critical';
  timestamp: string;
  read: boolean;
}

export interface DashboardMetrics {
  activeVehicles: number;
  totalVehicles: number;
  availableDrivers: number;
  totalDrivers: number;
  todaysDeliveries: number;
  completedDeliveriesToday: number;
  fuelUsageLiters: number;
  deliverySuccessRate: number; // %
  averageDelayMinutes: number;
  weatherImpactStatus: string;
  trafficAlertsCount: number;
  monthlyCarbonSavedKg: number;
}
