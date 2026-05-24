import { useMemo } from "react";
import type { Booking, Vehicle } from "../../api";
import { getBookingStatusLabel } from "../../features/shared/status";

interface BookingListProps {
  bookings: Booking[];
  vehicles: Vehicle[];
}

export default function BookingList({ bookings, vehicles }: BookingListProps) {
  const vehicleLookup = useMemo(() => {
    return new Map(
      vehicles.map((v) => [v.id, `${v.make} ${v.model} (${v.registrationNumber})`])
    );
  }, [vehicles]);

  if (bookings.length === 0) {
    return <p className="text-body-secondary">No bookings found.</p>;
  }

  return (
    <ul className="list-group list-group-flush">
      {bookings.map((booking) => (
        <li key={booking.id} className="list-group-item px-0">
          <div className="fw-semibold">{booking.bookedBy}</div>
          <small className="text-body-secondary">
            {vehicleLookup.get(booking.vehicleId) ?? `Vehicle #${booking.vehicleId}`}
            {" | "}
            {getBookingStatusLabel(booking.status)}
            {" | "}
            {new Date(booking.startDate).toLocaleDateString()} – {new Date(booking.endDate).toLocaleDateString()}
          </small>
        </li>
      ))}
    </ul>
  );
}

