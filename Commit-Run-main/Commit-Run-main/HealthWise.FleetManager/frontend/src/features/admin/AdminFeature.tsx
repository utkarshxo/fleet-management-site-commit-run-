import type { FleetData } from "../shared/types";

interface AdminFeatureProps {
  fleetData: FleetData;
  onRefresh: () => Promise<void>;
}

export default function AdminFeature({ fleetData, onRefresh }: AdminFeatureProps) {
  return (
    <section className="card shadow-sm">
      <div className="card-body">
        <h2 className="h5">Admin</h2>
        <p className="text-body-secondary">Basic admin tools for reviewing platform totals.</p>

        <div className="row g-3 mb-3">
          <div className="col-md-4"><div className="border rounded p-3">Vehicles: <strong>{fleetData.vehicles.length}</strong></div></div>
          <div className="col-md-4"><div className="border rounded p-3">Bookings: <strong>{fleetData.bookings.length}</strong></div></div>
          <div className="col-md-4"><div className="border rounded p-3">Trip Logs: <strong>{fleetData.travelLogs.length}</strong></div></div>
        </div>

        <button className="btn btn-outline-primary" type="button" onClick={() => void onRefresh()}>
          Refresh Data
        </button>
      </div>
    </section>
  );
}

