import { useEffect, useState } from "react";
import type { Booking, Vehicle } from "../../api";
import { getBookings, getVehicles } from "../../api";
import BookingSearch from "./BookingSearch";
import BookingList from "./BookingList";

export default function BookingPanel() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function load() {
      setLoading(true);
      setError("");
      try {
        const [bookingsData, vehiclesData] = await Promise.all([getBookings(), getVehicles()]);
        if (!ignore) {
          setBookings(bookingsData);
          setVehicles(vehiclesData);
        }
      } catch {
        if (!ignore) setError("Failed to load booking data.");
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    void load();
    return () => { ignore = true; };
  }, []);

  return (
    <section className="card shadow-sm">
      <div className="card-body">
        <h2 className="h5">Book a Vehicle</h2>

        {error && <div className="alert alert-danger py-2">{error}</div>}
        {loading && <div className="text-body-secondary mb-3">Loading...</div>}

        <BookingSearch />

        <hr />
        <h3 className="h6">My Bookings</h3>
        <BookingList bookings={bookings} vehicles={vehicles} />
      </div>
    </section>
  );
}

