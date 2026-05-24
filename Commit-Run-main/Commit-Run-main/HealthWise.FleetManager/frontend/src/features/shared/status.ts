export const vehicleStatuses = ["Available", "Booked", "UnderMaintenance", "Retired"] as const;
export const bookingStatuses = ["Pending", "Confirmed", "Active", "Completed", "Cancelled"] as const;

export function getVehicleStatusLabel(status: number): string {
  return vehicleStatuses[status] ?? "Unknown";
}

export function getBookingStatusLabel(status: number): string {
  return bookingStatuses[status] ?? "Unknown";
}

export interface VehicleStatusConfig {
  label: string;
  bg: string;
  color: string;
}

export const VEHICLE_STATUS_CONFIG: Record<number, VehicleStatusConfig> = {
  0: { label: "Available",   bg: "#DCFCE7", color: "#166534" },
  1: { label: "In Use",      bg: "#EDE9FE", color: "#5B21B6" },
  2: { label: "Maintenance", bg: "#FEF3C7", color: "#92400E" },
  3: { label: "Retired",     bg: "#F3F4F6", color: "#4B5563" },
};

