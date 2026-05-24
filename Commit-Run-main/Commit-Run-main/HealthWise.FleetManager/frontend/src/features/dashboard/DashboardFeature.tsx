import type { Booking, TravelLog, Vehicle } from "../../api";
import { getBookingStatusLabel, getVehicleStatusLabel } from "../shared/status";

interface DashboardFeatureProps {
  vehicles: Vehicle[];
  bookings: Booking[];
  travelLogs: TravelLog[];
}

export default function DashboardFeature({ vehicles, bookings, travelLogs }: DashboardFeatureProps) {
  const underMaintenance = vehicles.filter((vehicle) => vehicle.status === 2).length;
  const activeBookings = bookings.filter((booking) => booking.status === 2).length;
  const latestTrip = travelLogs[0];

  return (
    <section className="row g-3">
      <div className="col-md-4">
        <div className="card shadow-sm h-100">
          <div className="card-body">
            <h2 className="h6 text-body-secondary">Vehicles</h2>
            <p className="display-6 mb-1">{vehicles.length}</p>
            <small className="text-body-secondary">{underMaintenance} under maintenance</small>
          </div>
        </div>
      </div>
      <div className="col-md-4">
        <div className="card shadow-sm h-100">
          <div className="card-body">
            <h2 className="h6 text-body-secondary">Bookings</h2>
            <p className="display-6 mb-1">{bookings.length}</p>
            <small className="text-body-secondary">{activeBookings} active</small>
          </div>
        </div>
      </div>
      <div className="col-md-4">
        <div className="card shadow-sm h-100">
          <div className="card-body">
            <h2 className="h6 text-body-secondary">Trip Logs</h2>
            <p className="display-6 mb-1">{travelLogs.length}</p>
            <small className="text-body-secondary">Latest trip: {latestTrip ? new Date(latestTrip.date).toLocaleDateString() : "No trip logs"}</small>
          </div>
        </div>
      </div>

      <div className="col-lg-6">
        <div className="card shadow-sm h-100">
          <div className="card-body">
            <h3 className="h6">Recent Vehicles</h3>
            <ul className="list-group list-group-flush">
              {vehicles.slice(0, 5).map((vehicle) => (
                <li key={vehicle.id} className="list-group-item px-0">
                  <div className="fw-semibold">{vehicle.make} {vehicle.model}</div>
                  <small className="text-body-secondary">{vehicle.registrationNumber} | {getVehicleStatusLabel(vehicle.status)}</small>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="col-lg-6">
        <div className="card shadow-sm h-100">
          <div className="card-body">
            <h3 className="h6">Recent Bookings</h3>
            <ul className="list-group list-group-flush">
              {bookings.slice(0, 5).map((booking) => (
                <li key={booking.id} className="list-group-item px-0">
                  <div className="fw-semibold">{booking.bookedBy}</div>
                  <small className="text-body-secondary">{getBookingStatusLabel(booking.status)} | {new Date(booking.startDate).toLocaleDateString()} - {new Date(booking.endDate).toLocaleDateString()}</small>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

