import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Vehicle, NotificationItem } from '../types';
import { vehicleService, notificationService } from '../services/api';

export interface CriticalMaintenanceAlert {
  id: string;
  vehicleId: string;
  vehicleNumber: string;
  driverName: string;
  healthScore: number;
  healthIssues: string[];
  timestamp: string;
  locationCity: string;
  fuelType: string;
}

interface MaintenanceListenerContextType {
  criticalThreshold: number;
  setCriticalThreshold: (threshold: number) => void;
  isListening: boolean;
  setIsListening: (active: boolean) => void;
  criticalAlerts: CriticalMaintenanceAlert[];
  latestToastAlert: CriticalMaintenanceAlert | null;
  dismissToastAlert: () => void;
  dismissAlert: (id: string) => void;
  clearAllAlerts: () => void;
  simulateHealthDrop: (vehicleId?: string, customScore?: number) => Promise<void>;
  vehicles: Vehicle[];
  refreshVehicles: () => Promise<void>;
  resolveMaintenance: (vehicleId: string) => Promise<void>;
}

const MaintenanceListenerContext = createContext<MaintenanceListenerContextType | undefined>(undefined);

export const MaintenanceListenerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [criticalThreshold, setCriticalThreshold] = useState<number>(60); // Critical health score threshold (default 60%)
  const [isListening, setIsListening] = useState<boolean>(true);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [criticalAlerts, setCriticalAlerts] = useState<CriticalMaintenanceAlert[]>([]);
  const [latestToastAlert, setLatestToastAlert] = useState<CriticalMaintenanceAlert | null>(null);
  const [processedAlertsSet, setProcessedAlertsSet] = useState<Set<string>>(new Set());

  // Refresh vehicles list from server
  const refreshVehicles = useCallback(async () => {
    try {
      const data = await vehicleService.getVehicles();
      setVehicles(data);

      // Evaluate vehicle health scores against critical threshold
      data.forEach((v) => {
        const score = v.healthScore ?? 100;
        if (score <= criticalThreshold) {
          const alertKey = `${v.id}-${score}`;
          if (!processedAlertsSet.has(alertKey)) {
            const newAlert: CriticalMaintenanceAlert = {
              id: `alert-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
              vehicleId: v.id,
              vehicleNumber: v.vehicleNumber,
              driverName: v.driverName,
              healthScore: score,
              healthIssues: v.healthIssues || ['Critical telemetry anomaly', 'Sensor fault detected'],
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              locationCity: v.location?.city || 'In Transit',
              fuelType: v.fuelType
            };

            setCriticalAlerts((prev) => [newAlert, ...prev.filter((a) => a.vehicleId !== v.id)]);
            setLatestToastAlert(newAlert);
            setProcessedAlertsSet((prev) => new Set(prev).add(alertKey));

            // Async trigger backend notification
            notificationService.createNotification({
              title: `CRITICAL VEHICLE HEALTH: ${v.vehicleNumber} (${score}%)`,
              message: `Vehicle ${v.vehicleNumber} (${v.driverName}) dropped below threshold (${criticalThreshold}%). Health Score: ${score}%. Issues: ${(v.healthIssues || []).join(', ')}`,
              type: 'maintenance',
              severity: 'critical'
            }).catch(() => {});
          }
        }
      });
    } catch (err) {
      console.error('Failed to fetch vehicles for maintenance listener:', err);
    }
  }, [criticalThreshold, processedAlertsSet]);

  // Real-time listener interval polling (every 8 seconds when active)
  useEffect(() => {
    refreshVehicles();
    if (!isListening) return;

    const interval = setInterval(() => {
      refreshVehicles();
    }, 8000);

    return () => clearInterval(interval);
  }, [isListening, refreshVehicles]);

  // Simulate an IoT Telemetry drop below threshold
  const simulateHealthDrop = async (vehicleId?: string, customScore?: number) => {
    try {
      const targetVehicle = vehicleId 
        ? vehicles.find((v) => v.id === vehicleId)
        : vehicles.find((v) => (v.healthScore ?? 100) > criticalThreshold) || vehicles[0];

      if (!targetVehicle) return;

      const newScore = customScore !== undefined ? customScore : Math.floor(Math.random() * 20) + 35; // e.g. 35-55%
      const newIssues = [
        'IoT Telemetry Alert: Brake fluid pressure low (34 PSI)',
        'Engine cylinder #3 misfire',
        'IoT Battery thermistor overheating (68°C)'
      ];

      // Update backend via telemetry API
      const updated = await vehicleService.updateTelemetry(targetVehicle.id, {
        healthScore: newScore,
        healthIssues: newIssues,
        status: 'Maintenance'
      });

      // Update local state
      setVehicles((prev) => prev.map((v) => (v.id === updated.id ? updated : v)));

      const alertKey = `${updated.id}-${newScore}`;
      const alert: CriticalMaintenanceAlert = {
        id: `alert-sim-${Date.now()}`,
        vehicleId: updated.id,
        vehicleNumber: updated.vehicleNumber,
        driverName: updated.driverName,
        healthScore: newScore,
        healthIssues: newIssues,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        locationCity: updated.location?.city || 'In Transit',
        fuelType: updated.fuelType
      };

      setCriticalAlerts((prev) => [alert, ...prev.filter((a) => a.vehicleId !== updated.id)]);
      setLatestToastAlert(alert);
      setProcessedAlertsSet((prev) => new Set(prev).add(alertKey));
    } catch (err) {
      console.error('Error simulating health drop:', err);
    }
  };

  const resolveMaintenance = async (vehicleId: string) => {
    try {
      const updated = await vehicleService.updateTelemetry(vehicleId, {
        healthScore: 95,
        healthIssues: ['Maintenance complete', 'All sensors nominal'],
        status: 'Available'
      });
      setVehicles((prev) => prev.map((v) => (v.id === vehicleId ? updated : v)));
      setCriticalAlerts((prev) => prev.filter((a) => a.vehicleId !== vehicleId));
    } catch (err) {
      console.error('Error resolving maintenance:', err);
    }
  };

  const dismissToastAlert = () => {
    setLatestToastAlert(null);
  };

  const dismissAlert = (id: string) => {
    setCriticalAlerts((prev) => prev.filter((a) => a.id !== id));
  };

  const clearAllAlerts = () => {
    setCriticalAlerts([]);
  };

  return (
    <MaintenanceListenerContext.Provider
      value={{
        criticalThreshold,
        setCriticalThreshold,
        isListening,
        setIsListening,
        criticalAlerts,
        latestToastAlert,
        dismissToastAlert,
        dismissAlert,
        clearAllAlerts,
        simulateHealthDrop,
        vehicles,
        refreshVehicles,
        resolveMaintenance
      }}
    >
      {children}
    </MaintenanceListenerContext.Provider>
  );
};

export const useMaintenanceListener = () => {
  const context = useContext(MaintenanceListenerContext);
  if (!context) {
    throw new Error('useMaintenanceListener must be used within a MaintenanceListenerProvider');
  }
  return context;
};
