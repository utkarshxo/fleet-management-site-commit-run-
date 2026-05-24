import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import type { TravelLog, Vehicle } from "../../api";
import type { CreateTravelLogFeatureInput } from "../shared/types";

interface MyTripFeatureProps {
  vehicles: Vehicle[];
  travelLogs: TravelLog[];
  onCreateTravelLog: (payload: CreateTravelLogFeatureInput) => Promise<void>;
}

interface TravelLogForm {
  vehicleId: string;
  date: string;
  kmsTravelled: string;
  odometerReading: string;
  purpose: string;
  fuelAdded: string;
  fuelCost: string;
  driver: string;
  notes: string;
}

function toDateInputValue(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export default function MyTripFeature({ vehicles, travelLogs, onCreateTravelLog }: MyTripFeatureProps) {
  const [form, setForm] = useState<TravelLogForm>({
    vehicleId: "",
    date: toDateInputValue(new Date()),
    kmsTravelled: "0",
    odometerReading: "0",
    purpose: "",
    fuelAdded: "",
    fuelCost: "",
    driver: "",
    notes: ""
  });

  useEffect(() => {
    if (!form.vehicleId && vehicles.length > 0) {
      setForm((current) => ({ ...current, vehicleId: String(vehicles[0].id) }));
    }
  }, [vehicles, form.vehicleId]);

  const vehicleLookup = useMemo(() => {
    return new Map(vehicles.map((vehicle) => [vehicle.id, `${vehicle.make} ${vehicle.model} (${vehicle.registrationNumber})`]));
  }, [vehicles]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    await onCreateTravelLog({
      vehicleId: Number(form.vehicleId),
      date: new Date(`${form.date}T00:00:00`).toISOString(),
      kmsTravelled: Number(form.kmsTravelled),
      odometerReading: Number(form.odometerReading),
      purpose: form.purpose,
      fuelAdded: form.fuelAdded === "" ? null : Number(form.fuelAdded),
      fuelCost: form.fuelCost === "" ? null : Number(form.fuelCost),
      driver: form.driver || null,
      notes: form.notes || null
    });

    setForm((current) => ({
      ...current,
      kmsTravelled: "0",
      odometerReading: "0",
      purpose: "",
      fuelAdded: "",
      fuelCost: "",
      driver: "",
      notes: ""
    }));
  }

  return (
    <section className="card shadow-sm">
      <div className="card-body">
        <h2 className="h5">My Trip</h2>
        <form onSubmit={onSubmit} className="row g-2 mb-3">
          <div className="col-md-6">
            <select className="form-select" value={form.vehicleId} onChange={(event) => setForm({ ...form, vehicleId: event.target.value })} required>
              {vehicles.length === 0 && <option value="">Create a vehicle first</option>}
              {vehicles.map((vehicle) => (
                <option key={vehicle.id} value={vehicle.id}>{vehicle.make} {vehicle.model} ({vehicle.registrationNumber})</option>
              ))}
            </select>
          </div>
          <div className="col-md-6"><input className="form-control" type="date" value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} required /></div>
          <div className="col-md-6"><input className="form-control" type="number" placeholder="Kms travelled" value={form.kmsTravelled} onChange={(event) => setForm({ ...form, kmsTravelled: event.target.value })} min="0" step="0.1" required /></div>
          <div className="col-md-6"><input className="form-control" type="number" placeholder="Odometer reading" value={form.odometerReading} onChange={(event) => setForm({ ...form, odometerReading: event.target.value })} min="0" step="0.1" required /></div>
          <div className="col-md-6"><input className="form-control" placeholder="Purpose" value={form.purpose} onChange={(event) => setForm({ ...form, purpose: event.target.value })} required /></div>
          <div className="col-md-6"><input className="form-control" placeholder="Driver (optional)" value={form.driver} onChange={(event) => setForm({ ...form, driver: event.target.value })} /></div>
          <div className="col-md-6"><input className="form-control" type="number" placeholder="Fuel added (optional)" value={form.fuelAdded} onChange={(event) => setForm({ ...form, fuelAdded: event.target.value })} min="0" step="0.1" /></div>
          <div className="col-md-6"><input className="form-control" type="number" placeholder="Fuel cost (optional)" value={form.fuelCost} onChange={(event) => setForm({ ...form, fuelCost: event.target.value })} min="0" step="0.1" /></div>
          <div className="col-12"><textarea className="form-control" placeholder="Notes" value={form.notes} onChange={(event) => setForm({ ...form, notes: event.target.value })} /></div>
          <div className="col-12"><button className="btn btn-primary" type="submit" disabled={vehicles.length === 0}>Add Trip Log</button></div>
        </form>

        <ul className="list-group list-group-flush">
          {travelLogs.map((log) => (
            <li key={log.id} className="list-group-item px-0">
              <div className="fw-semibold">{vehicleLookup.get(log.vehicleId) ?? `Vehicle #${log.vehicleId}`}</div>
              <small className="text-body-secondary">{new Date(log.date).toLocaleDateString()} | {log.kmsTravelled} km | Odo {log.odometerReading}</small>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

