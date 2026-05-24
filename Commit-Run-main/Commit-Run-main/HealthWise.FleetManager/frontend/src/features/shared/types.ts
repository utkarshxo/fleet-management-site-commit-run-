import type { Booking, TravelLog, Vehicle } from "../../api";

export interface CreateVehicleFeatureInput {
  make: string;
  model: string;
  year: number;
  registrationNumber: string;
  colour: string;
  status: number;
  currentOdometer: number;
}

export interface CreateBookingFeatureInput {
  vehicleId: number;
  bookedBy: string;
  startDate: string;
  endDate: string;
  purpose: string;
  status: number;
  notes: string | null;
}

export interface CreateTravelLogFeatureInput {
  vehicleId: number;
  date: string;
  kmsTravelled: number;
  odometerReading: number;
  purpose: string;
  fuelAdded: number | null;
  fuelCost: number | null;
  driver: string | null;
  notes: string | null;
}

export interface FleetData {
  vehicles: Vehicle[];
  bookings: Booking[];
  travelLogs: TravelLog[];
}

