import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import type { Site, Vehicle } from "../../api";
import { getSites, searchAvailableVehicles } from "../../api";

interface SearchForm {
  siteId: string;
  vehicleType: string;
  startDateTime: string;
  endDateTime: string;
}

const vehicleTypes = [
  { label: "Any", value: "" },
  { label: "Sedan", value: "0" },
  { label: "SUV", value: "1" },
  { label: "Van", value: "2" },
  { label: "Utility", value: "3" },
  { label: "Bus", value: "4" },
  { label: "Truck", value: "5" },
  { label: "Other", value: "6" },
];

export default function BookingSearch() {
  const [form, setForm] = useState<SearchForm>({
    siteId: "",
    vehicleType: "",
    startDateTime: "",
    endDateTime: "",
  });

  const [sites, setSites] = useState<Site[]>([]);
  const [loadingSites, setLoadingSites] = useState(false);
  const [results, setResults] = useState<Vehicle[]>([]);
  const [searched, setSearched] = useState(false);
  const [loadingSearch, setLoadingSearch] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function loadSites() {
      setLoadingSites(true);
      try {
        const data = await getSites();
        if (!ignore) setSites(data);
      } catch {
        if (!ignore) setError("Failed to load sites.");
      } finally {
        if (!ignore) setLoadingSites(false);
      }
    }

    void loadSites();
    return () => { ignore = true; };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoadingSearch(true);
    setSearched(false);

    try {
      const data = await searchAvailableVehicles(
        form.siteId,
        form.startDateTime,
        form.endDateTime,
        form.vehicleType !== "" ? Number(form.vehicleType) : undefined
      );
      setResults(data);
      setSearched(true);
    } catch {
      setError("Search failed. Please try again.");
    } finally {
      setLoadingSearch(false);
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="row g-2 mb-3">
        <div className="col-md-6">
          <select
            className="form-select"
            value={form.siteId}
            onChange={(e) => setForm({ ...form, siteId: e.target.value })}
            required
            disabled={loadingSites}
          >
            <option value="">{loadingSites ? "Loading sites..." : "Select site"}</option>
            {sites.map((site) => (
              <option key={site.id} value={site.id}>{site.name}</option>
            ))}
          </select>
        </div>

        <div className="col-md-6">
          <select
            className="form-select"
            value={form.vehicleType}
            onChange={(e) => setForm({ ...form, vehicleType: e.target.value })}
          >
            {vehicleTypes.map((vt) => (
              <option key={vt.value} value={vt.value}>{vt.label}</option>
            ))}
          </select>
        </div>

        <div className="col-md-6">
          <input
            className="form-control"
            type="datetime-local"
            value={form.startDateTime}
            onChange={(e) => setForm({ ...form, startDateTime: e.target.value })}
            required
          />
        </div>

        <div className="col-md-6">
          <input
            className="form-control"
            type="datetime-local"
            value={form.endDateTime}
            onChange={(e) => setForm({ ...form, endDateTime: e.target.value })}
            required
          />
        </div>

        <div className="col-12">
          <button className="btn btn-secondary" type="submit" disabled={loadingSearch || loadingSites}>
            {loadingSearch ? "Searching..." : "Search Available Vehicles"}
          </button>
        </div>
      </form>

      {error && <div className="alert alert-danger py-2">{error}</div>}

      {searched && results.length === 0 && (
        <p className="text-body-secondary">No vehicles available for the selected criteria.</p>
      )}

      {results.length > 0 && (
        <ul className="list-group mb-3">
          {results.map((vehicle) => (
            <li key={vehicle.id} className="list-group-item">
              <div>{vehicle.make} {vehicle.model} ({vehicle.registrationNumber})</div>
              <small className="text-body-secondary">
                {vehicle.year} | Odometer: {vehicle.currentOdometer.toLocaleString()} km
              </small>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

