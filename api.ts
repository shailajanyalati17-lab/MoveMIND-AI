import axios from 'axios';
import { 
  User, 
  Vehicle, 
  Delivery, 
  NotificationItem, 
  DashboardMetrics, 
  RouteOptimizationResult, 
  TrafficPredictionResult, 
  DelayPredictionResult, 
  FleetOptimizationResult, 
  FuelCalculationResult 
} from '../types';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Interceptor to inject JWT token into request headers
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('movemind_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => Promise.reject(error));

export const authService = {
  login: async (email: string, password: string, role?: string) => {
    const res = await api.post<{ token: string; user: User }>('/auth/login', { email, password, role });
    return res.data;
  },
  register: async (data: { name: string; email: string; password: string; role: string }) => {
    const res = await api.post<{ token: string; user: User }>('/auth/register', data);
    return res.data;
  },
  sendOtp: async (data: { identifier: string; name?: string; role?: string; password?: string; isRegister?: boolean }) => {
    const res = await api.post<{ success: boolean; otp: string; message: string }>('/auth/send-otp', data);
    return res.data;
  },
  verifyOtp: async (data: { identifier: string; otp: string; name?: string; password?: string; role?: string; isRegister?: boolean }) => {
    const res = await api.post<{ token: string; user: User }>('/auth/verify-otp', data);
    return res.data;
  },
  googleLogin: async (data: { email: string; name?: string; avatar?: string; role?: string; credential?: string }) => {
    const res = await api.post<{ token: string; user: User }>('/auth/google', data);
    return res.data;
  },
  getMe: async () => {
    const res = await api.get<{ user: User }>('/auth/me');
    return res.data.user;
  }
};

export const dashboardService = {
  getDashboardData: async () => {
    const res = await api.get<{
      metrics: DashboardMetrics;
      recentDeliveries: Delivery[];
      activeVehiclesList: Vehicle[];
      notifications: NotificationItem[];
    }>('/dashboard');
    return res.data;
  }
};

export const vehicleService = {
  getVehicles: async () => {
    const res = await api.get<Vehicle[]>('/vehicles');
    return res.data;
  },
  addVehicle: async (vehicleData: Partial<Vehicle>) => {
    const res = await api.post<Vehicle>('/vehicles', vehicleData);
    return res.data;
  },
  updateVehicle: async (id: string, vehicleData: Partial<Vehicle>) => {
    const res = await api.put<Vehicle>(`/vehicles/${id}`, vehicleData);
    return res.data;
  },
  updateTelemetry: async (id: string, telemetry: { healthScore?: number; healthIssues?: string[]; status?: string; fuelLevel?: number }) => {
    const res = await api.post<Vehicle>(`/vehicles/${id}/telemetry`, telemetry);
    return res.data;
  },
  deleteVehicle: async (id: string) => {
    const res = await api.delete<{ message: string }>(`/vehicles/${id}`);
    return res.data;
  }
};

export const deliveryService = {
  getDeliveries: async () => {
    const res = await api.get<Delivery[]>('/deliveries');
    return res.data;
  },
  addDelivery: async (deliveryData: Partial<Delivery>) => {
    const res = await api.post<Delivery>('/deliveries', deliveryData);
    return res.data;
  },
  updateDelivery: async (id: string, deliveryData: Partial<Delivery>) => {
    const res = await api.put<Delivery>(`/deliveries/${id}`, deliveryData);
    return res.data;
  }
};

export const aiService = {
  optimizeRoute: async (data: {
    source: string;
    destination: string;
    vehicleType: string;
    priority: string;
    cargoWeight: number;
  }) => {
    const res = await api.post<RouteOptimizationResult>('/ai/optimize', data);
    return res.data;
  },
  predictTraffic: async (data: { city: string; route: string }) => {
    const res = await api.post<TrafficPredictionResult>('/ai/predict', data);
    return res.data;
  },
  predictDelay: async (data: {
    pickup: string;
    destination: string;
    vehicle: string;
    distanceKm: number;
    weatherCondition: string;
  }) => {
    const res = await api.post<DelayPredictionResult>('/ai/predict-delay', data);
    return res.data;
  },
  optimizeFleet: async () => {
    const res = await api.post<FleetOptimizationResult>('/ai/fleet-optimize', {});
    return res.data;
  },
  calculateFuel: async (data: {
    fuelPrice: number;
    distanceKm: number;
    mileage: number;
    fuelType: string;
    fleetSize: number;
  }) => {
    const res = await api.post<FuelCalculationResult>('/ai/fuel-calculate', data);
    return res.data;
  },
  sendChat: async (message: string, conversationHistory: { sender: string; text: string }[]) => {
    const res = await api.post<{ reply: string }>('/ai/chat', { message, conversationHistory });
    return res.data;
  }
};

export const notificationService = {
  getNotifications: async () => {
    const res = await api.get<NotificationItem[]>('/notifications');
    return res.data;
  },
  createNotification: async (data: { title: string; message: string; type?: string; severity?: string }) => {
    const res = await api.post<NotificationItem>('/notifications', data);
    return res.data;
  },
  markRead: async (id: string) => {
    const res = await api.put<NotificationItem>(`/notifications/${id}/read`);
    return res.data;
  }
};

export default api;
