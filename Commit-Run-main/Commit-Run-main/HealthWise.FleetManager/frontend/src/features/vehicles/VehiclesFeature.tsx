import { useState } from "react";
import type { FormEvent } from "react";
import type { Vehicle } from "../../api";
import type { CreateVehicleFeatureInput } from "../shared/types";
import { vehicleStatuses } from "../shared/status";
import VehicleCard from "./VehicleCard";
import VehicleList from "./VehicleList";

type ViewMode = "card" | "list";

interface VehiclesFeatureProps {
  vehicles: Vehicle[];
  onCreateVehicle: (payload: CreateVehicleFeatureInput) => Promise<void>;
}

interface VehicleForm {
  make: string;
  model: string;
  year: string;
  registrationNumber: string;
  colour: string;
  status: string;
  currentOdometer: string;
}

export default function VehiclesFeature({ vehicles, onCreateVehicle }: VehiclesFeatureProps) {
  const [form, setForm] = useState<VehicleForm>({
    make: "",
    model: "",
    year: String(new Date().getFullYear()),
    registrationNumber: "",
    colour: "",
    status: "0",
    currentOdometer: "0"
  });
  const [showForm, setShowForm] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>("card");

  const availableCount = vehicles.filter((v) => v.status === 0).length;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await onCreateVehicle({
      make: form.make,
      model: form.model,
      year: Number(form.year),
      registrationNumber: form.registrationNumber,
      colour: form.colour,
      status: Number(form.status),
      currentOdometer: Number(form.currentOdometer)
    });
    setForm((c) => ({ ...c, make: "", model: "", registrationNumber: "", colour: "", currentOdometer: "0" }));
    setShowForm(false);
  }

  return (
    <div className="container-fluid px-0">
      {/* Header */}
      <div className="d-flex align-items-start justify-content-between mb-4 gap-3 flex-wrap">
        <div>
          <h2 className="h4 fw-bold mb-1">Vehicle Fleet</h2>
          <p className="text-body-secondary mb-0" style={{ fontSize: "14px" }}>
            {availableCount} of {vehicles.length} vehicles available
          </p>
        </div>
        <div className="d-flex align-items-center gap-2">
          {/* View toggle */}
          <div className="btn-group" role="group" aria-label="View mode">
            <button
              type="button"
              className={`btn btn-sm ${viewMode === "card" ? "btn-primary" : "btn-outline-secondary"}`}
              onClick={() => setViewMode("card")}
              title="Card view"
            >
              <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
                <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            </button>
            <button
              type="button"
              className={`btn btn-sm ${viewMode === "list" ? "btn-primary" : "btn-outline-secondary"}`}
              onClick={() => setViewMode("list")}
              title="List view"
            >
              <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
          <button
            className="btn btn-primary btn-sm px-3"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? "Cancel" : "+ Add Vehicle"}
          </button>
        </div>
      </div>

      {/* Add vehicle form */}
      {showForm && (
        <div className="card shadow-sm mb-4">
          <div className="card-body">
            <h5 className="card-title mb-3">Add New Vehicle</h5>
            <form onSubmit={onSubmit} className="row g-2">
              <div className="col-md-6"><input className="form-control" placeholder="Make" value={form.make} onChange={(e) => setForm({ ...form, make: e.target.value })} required /></div>
              <div className="col-md-6"><input className="form-control" placeholder="Model" value={form.model} onChange={(e) => setForm({ ...form, model: e.target.value })} required /></div>
              <div className="col-md-4"><input className="form-control" type="number" placeholder="Year" value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} required /></div>
              <div className="col-md-4"><input className="form-control" placeholder="Registration" value={form.registrationNumber} onChange={(e) => setForm({ ...form, registrationNumber: e.target.value })} required /></div>
              <div className="col-md-4"><input className="form-control" placeholder="Colour" value={form.colour} onChange={(e) => setForm({ ...form, colour: e.target.value })} required /></div>
              <div className="col-md-6">
                <select className="form-select" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                  {vehicleStatuses.map((s, i) => <option key={s} value={i}>{s}</option>)}
                </select>
              </div>
              <div className="col-md-6"><input className="form-control" type="number" placeholder="Current odometer (km)" value={form.currentOdometer} onChange={(e) => setForm({ ...form, currentOdometer: e.target.value })} min="0" step="0.1" required /></div>
              <div className="col-12"><button className="btn btn-primary" type="submit">Save Vehicle</button></div>
            </form>
          </div>
        </div>
      )}

      {/* Vehicle view */}
      {viewMode === "card" ? (
        vehicles.length === 0 ? (
          <div className="text-center text-body-secondary py-5 border rounded-3">
            No vehicles found. Add your first vehicle above.
          </div>
        ) : (
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            {vehicles.map((vehicle) => (
              <div className="col" key={vehicle.id}>
                <VehicleCard vehicle={vehicle} />
              </div>
            ))}
          </div>
        )
      ) : (
        <VehicleList vehicles={vehicles} />
      )}
    </div>
  );
}
