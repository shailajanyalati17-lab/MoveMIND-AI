import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Safely patch Leaflet's L.DomUtil.getPosition to prevent 'Cannot read properties of undefined (reading _leaflet_pos)'
if (typeof window !== 'undefined' && L && L.DomUtil) {
  const originalGetPosition = L.DomUtil.getPosition;
  L.DomUtil.getPosition = function (el: HTMLElement) {
    if (!el) {
      return new L.Point(0, 0);
    }
    try {
      return originalGetPosition.call(this, el) || new L.Point(0, 0);
    } catch {
      return new L.Point(0, 0);
    }
  };
}

interface Waypoint {
  name: string;
  lat: number;
  lng: number;
}

interface VehicleMarker {
  id: string;
  vehicleNumber: string;
  driverName: string;
  location: { lat: number; lng: number; city: string };
  status: string;
}

interface MapVisualizerProps {
  waypoints?: Waypoint[];
  vehicles?: VehicleMarker[];
  center?: [number, number];
  zoom?: number;
  height?: string;
  className?: string;
}

// Custom icon creator
const createCustomIcon = (color: string, label?: string) => {
  return L.divIcon({
    className: 'custom-leaflet-marker',
    html: `<div style="background-color: ${color}; width: 26px; height: 26px; border-radius: 50%; border: 3px solid white; box-shadow: 0 4px 10px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 11px;">
      ${label || ''}
    </div>`,
    iconSize: [26, 26],
    iconAnchor: [13, 13]
  });
};

export const MapVisualizer: React.FC<MapVisualizerProps> = ({
  waypoints = [],
  vehicles = [],
  center = [17.40, 78.45], // Hyderabad default center
  zoom = 9,
  height = '400px',
  className = ''
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);

  // Initialize Map ONCE on mount
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container) return;

    // Clean up previous Leaflet instance ID on container if left dangling
    if ((container as any)._leaflet_id) {
      (container as any)._leaflet_id = null;
    }

    let map: L.Map;
    try {
      map = L.map(container, {
        center,
        zoom,
        zoomControl: true
      });
      mapInstanceRef.current = map;

      // Add Tile Layer
      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 19
      }).addTo(map);

      // Add a dedicated Layer Group for dynamic markers and polylines
      const layerGroup = L.layerGroup().addTo(map);
      layerGroupRef.current = layerGroup;

      // Force size update
      setTimeout(() => {
        try {
          map.invalidateSize();
        } catch {
          // ignore
        }
      }, 100);
    } catch (e) {
      console.warn('Map initialization safely handled:', e);
      return;
    }

    // Cleanup on unmount
    return () => {
      if (mapInstanceRef.current) {
        try {
          mapInstanceRef.current.off();
          mapInstanceRef.current.remove();
        } catch {
          // ignore cleanup timing errors
        }
        mapInstanceRef.current = null;
        layerGroupRef.current = null;
      }
      if (container && (container as any)._leaflet_id) {
        (container as any)._leaflet_id = null;
      }
    };
  }, []); // Run once on mount

  // Update Waypoints & Vehicles layer dynamically without re-creating map
  useEffect(() => {
    const map = mapInstanceRef.current;
    const layerGroup = layerGroupRef.current;
    if (!map || !layerGroup) return;

    try {
      // Clear previous layers
      layerGroup.clearLayers();

      const bounds = L.latLngBounds([]);

      // Draw waypoints and polyline if provided
      if (waypoints.length > 0) {
        const latLngs: [number, number][] = waypoints.map(w => [w.lat, w.lng]);
        latLngs.forEach((ll) => bounds.extend(ll));

        // Draw polyline route
        L.polyline(latLngs, {
          color: '#6366f1',
          weight: 5,
          opacity: 0.85,
          dashArray: '8, 8'
        }).addTo(layerGroup);

        // Add start marker
        const start = waypoints[0];
        L.marker([start.lat, start.lng], {
          icon: createCustomIcon('#10b981', 'A')
        })
          .bindPopup(`<b>Origin:</b> ${start.name}`)
          .addTo(layerGroup);

        // Add end marker
        if (waypoints.length > 1) {
          const end = waypoints[waypoints.length - 1];
          L.marker([end.lat, end.lng], {
            icon: createCustomIcon('#ef4444', 'B')
          })
            .bindPopup(`<b>Destination:</b> ${end.name}`)
            .addTo(layerGroup);
        }

        // Intermediate waypoints
        waypoints.slice(1, -1).forEach((wp, idx) => {
          L.marker([wp.lat, wp.lng], {
            icon: createCustomIcon('#3b82f6', `${idx + 1}`)
          })
            .bindPopup(`<b>Waypoint:</b> ${wp.name}`)
            .addTo(layerGroup);
        });
      }

      // Add Vehicle markers
      vehicles.forEach((v) => {
        const statusColor = v.status === 'In Transit' ? '#6366f1' : v.status === 'Available' ? '#10b981' : '#f59e0b';
        const marker = L.marker([v.location.lat, v.location.lng], {
          icon: createCustomIcon(statusColor, '🚛')
        }).addTo(layerGroup);

        marker.bindPopup(`
          <div style="font-family: sans-serif; font-size: 13px;">
            <strong style="color: #1e293b; font-size: 14px;">${v.vehicleNumber}</strong><br/>
            <span>Driver: ${v.driverName}</span><br/>
            <span>Location: ${v.location.city}</span><br/>
            <span style="color: ${statusColor}; font-weight: bold;">${v.status}</span>
          </div>
        `);

        bounds.extend([v.location.lat, v.location.lng]);
      });

      if (bounds.isValid()) {
        map.fitBounds(bounds, { padding: [40, 40] });
      }

      map.invalidateSize();
    } catch (err) {
      console.warn('Error updating map markers:', err);
    }
  }, [waypoints, vehicles]);

  return (
    <div className={`relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-lg ${className}`}>
      <div ref={mapContainerRef} style={{ height }} className="w-full z-0" />
      <div className="absolute top-3 right-3 z-[1000] bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300 shadow-md flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
        Live Traffic GPS Active
      </div>
    </div>
  );
};

