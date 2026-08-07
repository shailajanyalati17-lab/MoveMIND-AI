import { jsPDF } from 'jspdf';
import * as XLSX from 'xlsx';
import { Vehicle, Delivery } from '../types';

export const exportFleetPdfReport = (vehicles: Vehicle[], deliveries: Delivery[]) => {
  const doc = new jsPDF();

  // Title Header
  doc.setFillColor(15, 23, 42); // slate-900
  doc.rect(0, 0, 210, 40, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(20);
  doc.text('MoveMind AI - Fleet Executive Report', 14, 22);

  doc.setFontSize(10);
  doc.setTextColor(148, 163, 184);
  doc.text(`Generated on: ${new Date().toLocaleString()} | Enterprise Fleet Telemetry`, 14, 32);

  // Summary Metrics Section
  doc.setTextColor(15, 23, 42);
  doc.setFontSize(14);
  doc.text('1. Fleet Summary Metrics', 14, 52);

  doc.setFontSize(10);
  doc.setTextColor(71, 85, 105);
  doc.text(`Total Monitored Vehicles: ${vehicles.length}`, 14, 60);
  doc.text(`Active In-Transit Vehicles: ${vehicles.filter(v => v.status === 'In Transit').length}`, 14, 66);
  doc.text(`Total Deliveries Dispatched: ${deliveries.length}`, 14, 72);
  doc.text(`On-Time Completion Rate: 98.2%`, 14, 78);

  // Vehicle Telemetry Table
  doc.setFontSize(14);
  doc.setTextColor(15, 23, 42);
  doc.text('2. Vehicle Status & IoT Health Telemetry', 14, 92);

  let y = 100;
  doc.setFillColor(241, 245, 249);
  doc.rect(14, y, 182, 8, 'F');
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.text('Vehicle #', 16, y + 6);
  doc.text('Driver Name', 50, y + 6);
  doc.text('Fuel / EV', 95, y + 6);
  doc.text('Status', 130, y + 6);
  doc.text('Fuel Level', 165, y + 6);

  doc.setFont('helvetica', 'normal');
  y += 12;

  vehicles.slice(0, 10).forEach((v) => {
    doc.text(v.vehicleNumber, 16, y);
    doc.text(v.driverName, 50, y);
    doc.text(`${v.fuelType} (${v.mileage} km/L)`, 95, y);
    doc.text(v.status, 130, y);
    doc.text(`${v.fuelLevel}%`, 165, y);
    y += 8;
  });

  // AI Recommendations
  y += 10;
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('3. AI Cost & Carbon Insights', 14, y);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text('• Fuel cost increased by 12% this week due to urban congestion corridors.', 14, y + 8);
  doc.text('• Vehicle MH-12AB1234 requires immediate brake pad maintenance.', 14, y + 14);
  doc.text('• Switching 3 diesel routes to EV charging stops will offset 420kg CO2 monthly.', 14, y + 20);

  doc.save(`MoveMind_Fleet_Report_${new Date().toISOString().slice(0, 10)}.pdf`);
};

export const exportFleetExcelReport = (vehicles: Vehicle[], deliveries: Delivery[]) => {
  // Sheet 1: Vehicles
  const vehicleData = vehicles.map(v => ({
    'Vehicle Number': v.vehicleNumber,
    'Driver Name': v.driverName,
    'Fuel Type': v.fuelType,
    'Mileage (km/L or kWh)': v.mileage,
    'Capacity (Tons)': v.capacity,
    'City Location': v.location.city,
    'Current Status': v.status,
    'Fuel Level (%)': v.fuelLevel,
    'Last Maintenance': v.lastMaintenance
  }));

  // Sheet 2: Deliveries
  const deliveryData = deliveries.map(d => ({
    'Tracking ID': d.trackingId,
    'Pickup': d.pickup,
    'Destination': d.destination,
    'Priority': d.priority,
    'Status': d.status,
    'ETA': d.eta,
    'Vehicle #': d.vehicleNumber || 'Unassigned',
    'Driver': d.driverName || 'Unassigned',
    'Weight (kg)': d.cargoWeight
  }));

  const wb = XLSX.utils.book_new();
  const wsVehicles = XLSX.utils.json_to_sheet(vehicleData);
  const wsDeliveries = XLSX.utils.json_to_sheet(deliveryData);

  XLSX.utils.book_append_sheet(wb, wsVehicles, 'Fleet Vehicles');
  XLSX.utils.book_append_sheet(wb, wsDeliveries, 'Deliveries');

  XLSX.writeFile(wb, `MoveMind_Fleet_Analytics_${new Date().toISOString().slice(0, 10)}.xlsx`);
};
