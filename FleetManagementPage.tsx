import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { vehicleService, deliveryService } from '../services/api';
import { Vehicle, FuelType, VehicleStatus, Delivery, DeliveryPriority, DeliveryStatus } from '../types';
import { useAuth } from '../context/AuthContext';
import { 
  Truck, 
  Plus, 
  Search, 
  Filter, 
  Edit3, 
  Trash2, 
  Fuel, 
  Gauge, 
  MapPin, 
  Calendar, 
  CheckCircle2, 
  X, 
  Wrench,
  Package,
  User,
  ShieldCheck,
  Clock,
  Eye
} from 'lucide-react';

export const FleetManagementPage: React.FC = () => {
  const { user } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState<'vehicles' | 'deliveries'>(
    searchParams.get('tab') === 'deliveries' ? 'deliveries' : 'vehicles'
  );
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [deliveries, setDeliveries] = useState<Delivery[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [fuelFilter, setFuelFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');

  useEffect(() => {
    const paramSearch = searchParams.get('search');
    if (paramSearch !== null) {
      setSearchTerm(paramSearch);
    }
    const paramTab = searchParams.get('tab');
    if (paramTab === 'deliveries') {
      setActiveTab('deliveries');
    }
  }, [searchParams]);

  // Modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);

  // New Delivery Modal state
  const [isAddDeliveryModalOpen, setIsAddDeliveryModalOpen] = useState(false);
  const [selectedDelivery, setSelectedDelivery] = useState<Delivery | null>(null);
  const [deliveryFormData, setDeliveryFormData] = useState({
    driverName: 'Ramesh Kumar',
    vehicleNumber: 'MM-TRK-901',
    cargoType: 'Pharmaceutical Vaccines',
    cargoWeight: 4500,
    pickup: 'RGIA Shamshabad Air Cargo',
    destination: 'HITEC City Tech Park',
    priority: 'High' as DeliveryPriority,
    eta: '25 mins',
    status: 'In Transit' as DeliveryStatus
  });

  // Form State
  const [formData, setFormData] = useState({
    vehicleNumber: '',
    driverName: '',
    fuelType: 'EV' as FuelType,
    mileage: 3.5,
    capacity: 10,
    city: 'Hyderabad, TS',
    lat: 17.3850,
    lng: 78.4867,
    status: 'Available' as VehicleStatus,
    todaysTrips: 0,
    fuelLevel: 100
  });

  const canEdit = user?.role === 'Fleet Manager';
  const canDelete = user?.role === 'Fleet Manager';

  const fetchVehiclesAndDeliveries = async () => {
    try {
      const [vData, dData] = await Promise.all([
        vehicleService.getVehicles(),
        deliveryService.getDeliveries()
      ]);
      setVehicles(vData);
      setDeliveries(dData);
    } catch (err) {
      console.error('Failed to load fleet data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVehiclesAndDeliveries();
  }, []);

  const handleCreateDelivery = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await deliveryService.addDelivery(deliveryFormData);
      setIsAddDeliveryModalOpen(false);
      fetchVehiclesAndDeliveries();
    } catch (err) {
      console.error('Failed to create delivery:', err);
    }
  };

  const handleUpdateDeliveryStatus = async (id: string, newStatus: DeliveryStatus) => {
    try {
      await deliveryService.updateDelivery(id, { status: newStatus });
      if (selectedDelivery && selectedDelivery.id === id) {
        setSelectedDelivery({ ...selectedDelivery, status: newStatus });
      }
      fetchVehiclesAndDeliveries();
    } catch (err) {
      console.error('Failed to update delivery status:', err);
    }
  };

  const handleOpenAddModal = () => {
    setFormData({
      vehicleNumber: `MM-TRK-${Math.floor(100 + Math.random() * 900)}`,
      driverName: '',
      fuelType: 'EV',
      mileage: 3.5,
      capacity: 12,
      city: 'Hyderabad, TS',
      lat: 17.3850,
      lng: 78.4867,
      status: 'Available',
      todaysTrips: 0,
      fuelLevel: 100
    });
    setEditingVehicle(null);
    setIsAddModalOpen(true);
  };

  const handleOpenEditModal = (v: Vehicle) => {
    setEditingVehicle(v);
    setFormData({
      vehicleNumber: v.vehicleNumber,
      driverName: v.driverName,
      fuelType: v.fuelType,
      mileage: v.mileage,
      capacity: v.capacity,
      city: v.location.city,
      lat: v.location.lat,
      lng: v.location.lng,
      status: v.status,
      todaysTrips: v.todaysTrips,
      fuelLevel: v.fuelLevel
    });
    setIsAddModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        vehicleNumber: formData.vehicleNumber,
        driverName: formData.driverName,
        fuelType: formData.fuelType,
        mileage: Number(formData.mileage),
        capacity: Number(formData.capacity),
        location: {
          city: formData.city,
          lat: Number(formData.lat),
          lng: Number(formData.lng)
        },
        status: formData.status,
        todaysTrips: Number(formData.todaysTrips),
        fuelLevel: Number(formData.fuelLevel)
      };

      if (editingVehicle) {
        await vehicleService.updateVehicle(editingVehicle.id, payload);
      } else {
        await vehicleService.addVehicle(payload);
      }

      setIsAddModalOpen(false);
      fetchVehiclesAndDeliveries();
    } catch (err) {
      console.error('Error saving vehicle:', err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to remove this vehicle from the fleet?')) return;
    try {
      await vehicleService.deleteVehicle(id);
      fetchVehiclesAndDeliveries();
    } catch (err) {
      console.error('Error deleting vehicle:', err);
    }
  };

  const filteredVehicles = vehicles.filter((v) => {
    const matchesSearch =
      v.vehicleNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.driverName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.location.city.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFuel = fuelFilter === 'All' || v.fuelType === fuelFilter;
    const matchesStatus = statusFilter === 'All' || v.status === statusFilter;

    return matchesSearch && matchesFuel && matchesStatus;
  });

  const filteredDeliveries = deliveries.filter((d) => {
    const matchesSearch =
      d.trackingId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (d.driverName && d.driverName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      d.cargoType.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.pickup.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.destination.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'All' || d.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-4 md:p-8 space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Truck className="w-7 h-7 text-indigo-500" /> Fleet & Driver Operations
            </h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Real-time status tracking, driver assignments, product cargo delivery monitoring, and dispatching.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {canEdit && activeTab === 'vehicles' && (
            <button
              onClick={handleOpenAddModal}
              className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.02]"
            >
              <Plus className="w-4 h-4" /> Add Vehicle
            </button>
          )}
          {canEdit && activeTab === 'deliveries' && (
            <button
              onClick={() => setIsAddDeliveryModalOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-emerald-600/30 transition-all hover:scale-[1.02]"
            >
              <Plus className="w-4 h-4" /> Dispatch Product Delivery
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('vehicles')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'vehicles'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Truck className="w-4 h-4" /> Fleet Vehicles ({vehicles.length})
        </button>
        <button
          onClick={() => setActiveTab('deliveries')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'deliveries'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Package className="w-4 h-4" /> Driver Product Deliveries ({deliveries.length})
        </button>
      </div>

      {/* Filters & Search */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={
              activeTab === 'vehicles'
                ? "Search vehicle number, driver, city..."
                : "Search tracking ID, driver, cargo, location..."
            }
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          {activeTab === 'vehicles' && (
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-slate-400" />
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Fuel:</span>
              <select
                value={fuelFilter}
                onChange={(e) => setFuelFilter(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white"
              >
                <option value="All">All Fuels</option>
                <option value="EV">EV</option>
                <option value="Diesel">Diesel</option>
                <option value="Petrol">Petrol</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Hydrogen">Hydrogen</option>
              </select>
            </div>
          )}

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white"
            >
              <option value="All">All Statuses</option>
              <option value="In Transit">In Transit</option>
              <option value="Delivered">Delivered</option>
              <option value="Available">Available</option>
              <option value="Pending">Pending</option>
              <option value="Delayed">Delayed</option>
              <option value="Maintenance">Maintenance</option>
            </select>
          </div>
        </div>
      </div>

      {/* View 1: Fleet Vehicles Grid */}
      {activeTab === 'vehicles' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVehicles.map((v) => (
            <div
              key={v.id}
              className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 hover:shadow-md transition-shadow relative overflow-hidden"
            >
              {/* Top Bar */}
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-base font-black text-slate-900 dark:text-white">{v.vehicleNumber}</span>
                  <span className="block text-xs text-slate-500 font-medium">Driver: {v.driverName}</span>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold ${
                    v.status === 'In Transit'
                      ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                      : v.status === 'Available'
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                      : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                  }`}
                >
                  {v.status}
                </span>
              </div>

              {/* Spec Cards */}
              <div className="grid grid-cols-3 gap-2 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 text-center">
                <div>
                  <span className="block text-[10px] text-slate-400 font-medium">Fuel Type</span>
                  <span className="text-xs font-bold text-slate-900 dark:text-white">{v.fuelType}</span>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 font-medium">Efficiency</span>
                  <span className="text-xs font-bold text-slate-900 dark:text-white">{v.mileage} {v.fuelType === 'EV' ? 'km/kWh' : 'km/L'}</span>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 font-medium">Capacity</span>
                  <span className="text-xs font-bold text-slate-900 dark:text-white">{v.capacity} Tons</span>
                </div>
              </div>

              {/* Location & Fuel Level */}
              <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-rose-500" />
                  <span>{v.location.city}</span>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-semibold">
                    <span>Charge / Fuel Level</span>
                    <span>{v.fuelLevel}%</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${
                        v.fuelLevel > 50 ? 'bg-emerald-500' : v.fuelLevel > 20 ? 'bg-amber-500' : 'bg-rose-500'
                      }`}
                      style={{ width: `${v.fuelLevel}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between text-xs">
                <span className="text-slate-400 text-[11px]">Today: {v.todaysTrips} trips</span>

                <div className="flex items-center gap-2">
                  {canEdit && (
                    <button
                      onClick={() => handleOpenEditModal(v)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                      title="Edit vehicle"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                  )}
                  {canDelete && (
                    <button
                      onClick={() => handleDelete(v.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer"
                      title="Delete vehicle"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* View 2: Driver Product Deliveries Table */}
      {activeTab === 'deliveries' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <Package className="w-5 h-5 text-indigo-500" /> Driver Product Delivery Directory
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Detailed listing of active cargo shipments, assigned drivers, vehicles, and real-time dispatch status.
              </p>
            </div>
            {canEdit && (
              <button
                onClick={() => setIsAddDeliveryModalOpen(true)}
                className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Dispatch Delivery
              </button>
            )}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-200 dark:border-slate-700">
                <tr>
                  <th className="p-3">Tracking ID</th>
                  <th className="p-3">Driver Name</th>
                  <th className="p-3">Product / Cargo Description</th>
                  <th className="p-3">Vehicle Assigned</th>
                  <th className="p-3">Route (Pickup &rarr; Dest)</th>
                  <th className="p-3">Priority</th>
                  <th className="p-3">ETA</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
                {filteredDeliveries.map((d) => (
                  <tr key={d.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="p-3 font-bold font-mono text-indigo-600 dark:text-indigo-400">{d.trackingId}</td>
                    <td className="p-3 font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-indigo-500" />
                      <span>{d.driverName || 'Unassigned'}</span>
                    </td>
                    <td className="p-3 text-slate-700 dark:text-slate-300">
                      <span className="font-semibold text-slate-900 dark:text-white">{d.cargoType}</span> ({d.cargoWeight} kg)
                    </td>
                    <td className="p-3 font-mono font-semibold text-slate-600 dark:text-slate-300">
                      {d.vehicleNumber || 'Unassigned'}
                    </td>
                    <td className="p-3 text-slate-600 dark:text-slate-300">
                      {d.pickup} &rarr; {d.destination}
                    </td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          d.priority === 'Urgent'
                            ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                            : d.priority === 'High'
                            ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                            : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {d.priority}
                      </span>
                    </td>
                    <td className="p-3 text-slate-600 dark:text-slate-300 font-mono">{d.eta}</td>
                    <td className="p-3">
                      <select
                        value={d.status}
                        onChange={(e) => handleUpdateDeliveryStatus(d.id, e.target.value as DeliveryStatus)}
                        className={`px-2.5 py-1 rounded-xl text-xs font-bold border ${
                          d.status === 'In Transit'
                            ? 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950 dark:text-indigo-300 dark:border-indigo-800'
                            : d.status === 'Delivered'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800'
                            : 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-800'
                        }`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Transit">In Transit</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Delayed">Delayed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="p-3 text-right">
                      <button
                        onClick={() => setSelectedDelivery(d)}
                        className="px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-300 text-[11px] font-bold hover:bg-indigo-100 transition-colors cursor-pointer"
                      >
                        Inspect
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add / Edit Vehicle Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {editingVehicle ? 'Edit Vehicle Details' : 'Add New Vehicle to Fleet'}
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Vehicle Number
                  </label>
                  <input
                    type="text"
                    value={formData.vehicleNumber}
                    onChange={(e) => setFormData({ ...formData, vehicleNumber: e.target.value })}
                    required
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Driver Name
                  </label>
                  <input
                    type="text"
                    value={formData.driverName}
                    onChange={(e) => setFormData({ ...formData, driverName: e.target.value })}
                    required
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Fuel Type
                  </label>
                  <select
                    value={formData.fuelType}
                    onChange={(e) => setFormData({ ...formData, fuelType: e.target.value as FuelType })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                  >
                    <option value="EV">EV</option>
                    <option value="Diesel">Diesel</option>
                    <option value="Petrol">Petrol</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="Hydrogen">Hydrogen</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Mileage (km/unit)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.mileage}
                    onChange={(e) => setFormData({ ...formData, mileage: Number(e.target.value) })}
                    required
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Capacity (Tons)
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    value={formData.capacity}
                    onChange={(e) => setFormData({ ...formData, capacity: Number(e.target.value) })}
                    required
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Current City
                  </label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    required
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as VehicleStatus })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                  >
                    <option value="Available">Available</option>
                    <option value="In Transit">In Transit</option>
                    <option value="Maintenance">Maintenance</option>
                    <option value="Idle">Idle</option>
                  </select>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 dark:text-slate-400 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 cursor-pointer"
                >
                  {editingVehicle ? 'Save Changes' : 'Add Vehicle'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Dispatch Product Delivery Modal */}
      {isAddDeliveryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4 text-slate-900 dark:text-white">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Package className="w-5 h-5 text-indigo-500" />
                <h3 className="text-base font-bold">Dispatch New Driver Product Delivery</h3>
              </div>
              <button
                onClick={() => setIsAddDeliveryModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateDelivery} className="space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Driver Name
                  </label>
                  <input
                    type="text"
                    value={deliveryFormData.driverName}
                    onChange={(e) => setDeliveryFormData({ ...deliveryFormData, driverName: e.target.value })}
                    required
                    placeholder="e.g. Ramesh Kumar"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Assigned Vehicle Number
                  </label>
                  <input
                    type="text"
                    value={deliveryFormData.vehicleNumber}
                    onChange={(e) => setDeliveryFormData({ ...deliveryFormData, vehicleNumber: e.target.value })}
                    required
                    placeholder="e.g. MM-TRK-901"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Product / Cargo Type
                  </label>
                  <input
                    type="text"
                    value={deliveryFormData.cargoType}
                    onChange={(e) => setDeliveryFormData({ ...deliveryFormData, cargoType: e.target.value })}
                    required
                    placeholder="e.g. Pharma Vaccines"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Cargo Weight (kg)
                  </label>
                  <input
                    type="number"
                    value={deliveryFormData.cargoWeight}
                    onChange={(e) => setDeliveryFormData({ ...deliveryFormData, cargoWeight: Number(e.target.value) })}
                    required
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Pickup Location
                  </label>
                  <input
                    type="text"
                    value={deliveryFormData.pickup}
                    onChange={(e) => setDeliveryFormData({ ...deliveryFormData, pickup: e.target.value })}
                    required
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Destination Address
                  </label>
                  <input
                    type="text"
                    value={deliveryFormData.destination}
                    onChange={(e) => setDeliveryFormData({ ...deliveryFormData, destination: e.target.value })}
                    required
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Priority
                  </label>
                  <select
                    value={deliveryFormData.priority}
                    onChange={(e) => setDeliveryFormData({ ...deliveryFormData, priority: e.target.value as DeliveryPriority })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
                  >
                    <option value="Urgent">Urgent</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Estimated Time (ETA)
                  </label>
                  <input
                    type="text"
                    value={deliveryFormData.eta}
                    onChange={(e) => setDeliveryFormData({ ...deliveryFormData, eta: e.target.value })}
                    required
                    placeholder="e.g. 30 mins"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Initial Status
                  </label>
                  <select
                    value={deliveryFormData.status}
                    onChange={(e) => setDeliveryFormData({ ...deliveryFormData, status: e.target.value as DeliveryStatus })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
                  >
                    <option value="In Transit">In Transit</option>
                    <option value="Pending">Pending</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Delayed">Delayed</option>
                  </select>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAddDeliveryModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 dark:text-slate-400 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 cursor-pointer"
                >
                  Dispatch Product Delivery
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Inspect Delivery Modal (from Fleet view) */}
      {selectedDelivery && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn text-slate-100">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl max-w-xl w-full space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-2xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  <Package className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-white">Driver Product Delivery Inspection</h3>
                  <p className="text-xs text-slate-400 font-mono">Tracking ID: {selectedDelivery.trackingId}</p>
                </div>
              </div>
              <button 
                onClick={() => setSelectedDelivery(null)}
                className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-indigo-400" /> Assigned Driver
                </span>
                <p className="text-sm font-black text-white">{selectedDelivery.driverName || 'Unassigned Driver'}</p>
                <p className="text-xs text-slate-400">Vehicle: <span className="text-indigo-300 font-mono">{selectedDelivery.vehicleNumber || 'N/A'}</span></p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                  <Package className="w-3.5 h-3.5 text-cyan-400" /> Product Payload
                </span>
                <p className="text-sm font-black text-white">{selectedDelivery.cargoType}</p>
                <p className="text-xs text-slate-400">Weight: {selectedDelivery.cargoWeight} kg</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Route Origin:</span>
                <span className="font-bold text-white">{selectedDelivery.pickup}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Destination Hub:</span>
                <span className="font-bold text-white">{selectedDelivery.destination}</span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-800">
                <span className="text-slate-400">Estimated Arrival (ETA):</span>
                <span className="font-mono text-indigo-300 font-bold">{selectedDelivery.eta}</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-indigo-950/30 border border-indigo-800/40 space-y-3">
              <p className="text-xs font-bold text-indigo-200">Manager Live Status Control:</p>
              <div className="flex flex-wrap gap-2">
                {(['Pending', 'In Transit', 'Delivered', 'Delayed', 'Cancelled'] as DeliveryStatus[]).map((st) => (
                  <button
                    key={st}
                    onClick={() => handleUpdateDeliveryStatus(selectedDelivery.id, st)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      selectedDelivery.status === st
                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/40'
                        : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedDelivery(null)}
                className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold cursor-pointer"
              >
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FleetManagementPage;
