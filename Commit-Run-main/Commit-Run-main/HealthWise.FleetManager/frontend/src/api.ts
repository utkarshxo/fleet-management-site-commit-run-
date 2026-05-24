const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? "").trim();

export interface Vehicle {
  id: number;
  make: string;
  model: string;
  year: number;
  registrationNumber: string;
  colour: string;
  vehicleType: number;
  status: number;
  currentOdometer: number;
}

export interface Booking {
  id: number;
  vehicleId: number;
  bookedBy: string;
  startDate: string;
  endDate: string;
  purpose: string;
  status: number;
  notes: string | null;
}

export interface TravelLog {
  id: number;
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

export interface Site {
  id: string;
  name: string;
}

export interface CreateVehiclePayload {
  make: string;
  model: string;
  year: number;
  registrationNumber: string;
  colour: string;
  status: number;
  currentOdometer: number;
}

export interface CreateBookingPayload {
  vehicleId: number;
  bookedBy: string;
  startDate: string;
  endDate: string;
  purpose: string;
  status: number;
  notes: string | null;
}

export interface CreateTravelLogPayload {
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

async function apiRequest<TResponse>(path: string, options: RequestInit = {}): Promise<TResponse> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers ?? {})
    },
    ...options
  });

  if (!response.ok) {
    let message = "Request failed.";
    try {
      message = await response.text();
    } catch {
      // Keep fallback message.
    }

    throw new Error(message || "Request failed.");
  }

  if (response.status === 204) {
    return null as TResponse;
  }

  return response.json() as Promise<TResponse>;
}

export function getVehicles(): Promise<Vehicle[]> {
  return apiRequest<Vehicle[]>('/api/vehicles');
}

export function getSites(): Promise<Site[]> {
  return apiRequest<Site[]>('/api/sites');
}

export function createVehicle(payload: CreateVehiclePayload): Promise<Vehicle> {
  return apiRequest<Vehicle>("/api/vehicles", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function getBookings(): Promise<Booking[]> {
  return apiRequest<Booking[]>("/api/bookings");
}

export function createBooking(payload: CreateBookingPayload): Promise<Booking> {
  return apiRequest<Booking>("/api/bookings", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function searchAvailableVehicles(
  siteId: string,
  startDateTime: string,
  endDateTime: string,
  vehicleType?: number
): Promise<Vehicle[]> {
  const params = new URLSearchParams({ siteId, startDateTime, endDateTime });
  if (vehicleType !== undefined) {
    params.set("vehicleType", String(vehicleType));
  }
  return apiRequest<Vehicle[]>(`/api/bookings/available-vehicles?${params}`);
}

export function getTravelLogs(): Promise<TravelLog[]> {
  return apiRequest<TravelLog[]>("/api/travellogs");
}

export function createTravelLog(payload: CreateTravelLogPayload): Promise<TravelLog> {
  return apiRequest<TravelLog>("/api/travellogs", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}
