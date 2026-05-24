import type { TravelLog, Vehicle } from "../../api";
import { getVehicleStatusLabel } from "../shared/status";

interface MaintenanceFeatureProps {
  vehicles: Vehicle[];
  travelLogs: TravelLog[];
}

export default function MaintenanceFeature({ vehicles, travelLogs }: MaintenanceFeatureProps) {
  const maintenanceVehicles = vehicles.filter((vehicle) => vehicle.status === 2 || vehicle.status === 3);

  return (
    <section className="card shadow-sm">
      <div className="card-body">
        <h2 className="h5">Maintenance</h2>
        <p className="text-body-secondary">Track vehicles that are under maintenance or retired.</p>

        <ul className="list-group list-group-flush">
          {maintenanceVehicles.map((vehicle) => {
            const latestLog = travelLogs.find((log) => log.vehicleId === vehicle.id);
            return (
              <li key={vehicle.id} className="list-group-item px-0">
                <div className="fw-semibold">{vehicle.make} {vehicle.model} ({vehicle.registrationNumber})</div>
                <small className="text-body-secondary">{getVehicleStatusLabel(vehicle.status)} | Odo {vehicle.currentOdometer}</small>
                {latestLog && (
                  <div>
                    <small className="text-body-secondary">Last trip: {new Date(latestLog.date).toLocaleDateString()} ({latestLog.kmsTravelled} km)</small>
                  </div>
                )}
              </li>
            );
          })}
          {maintenanceVehicles.length === 0 && (
            <li className="list-group-item px-0 text-body-secondary">No vehicles currently flagged for maintenance.</li>
          )}
        </ul>
      </div>
    </section>
  );
}

