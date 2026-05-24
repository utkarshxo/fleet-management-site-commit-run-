import { useEffect, useMemo, useState } from "react";
import {
  createBooking,
  createTravelLog,
  createVehicle,
  getBookings,
  getTravelLogs,
  getVehicles,
  type Booking,
  type CreateBookingPayload,
  type CreateTravelLogPayload,
  type CreateVehiclePayload,
  type TravelLog,
  type Vehicle
} from "./api";
import AdminFeature from "./features/admin/AdminFeature";
import BookingPanel from "./components/booking";
import DashboardFeature from "./features/dashboard/DashboardFeature";
import MaintenanceFeature from "./features/maintenance/MaintenanceFeature";
import MyTripFeature from "./features/my-trip/MyTripFeature";
import VehiclesFeature from "./features/vehicles/VehiclesFeature";
import healthWiseLogo from "./assets/hw-logo.png";

const featureTabs = [
  { key: "dashboard", label: "Dashboard" },
  { key: "my-trip", label: "My Trip" },
  { key: "bookings", label: "Bookings" },
  { key: "vehicles", label: "Vehicles" },
  { key: "maintenance", label: "Maintenance" },
  { key: "admin", label: "Admin" }
] as const;

type FeatureKey = (typeof featureTabs)[number]["key"];

export default function App() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeFeature, setActiveFeature] = useState<FeatureKey>("dashboard");
  const [adminDropdownOpen, setAdminDropdownOpen] = useState(false);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [travelLogs, setTravelLogs] = useState<TravelLog[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadAllData(): Promise<void> {
    setLoading(true);
    setError("");

    try {
      const [vehiclesResponse, bookingsResponse, travelLogsResponse] = await Promise.all([
        getVehicles(),
        getBookings(),
        getTravelLogs()
      ]);

      setVehicles(vehiclesResponse);
      setBookings(bookingsResponse);
      setTravelLogs(travelLogsResponse);
    } catch (requestError: unknown) {
      setError(requestError instanceof Error ? requestError.message : "Unable to load data.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadAllData();
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-bs-theme", theme);
  }, [theme]);

  async function onCreateVehicle(payload: CreateVehiclePayload): Promise<void> {
    setError("");
    try {
      await createVehicle(payload);
      await loadAllData();
    } catch (requestError: unknown) {
      setError(requestError instanceof Error ? requestError.message : "Unable to create vehicle.");
    }
  }

  async function onCreateBooking(payload: CreateBookingPayload): Promise<void> {
    setError("");
    try {
      await createBooking(payload);
      await loadAllData();
    } catch (requestError: unknown) {
      setError(requestError instanceof Error ? requestError.message : "Unable to create booking.");
    }
  }

  async function onCreateTravelLog(payload: CreateTravelLogPayload): Promise<void> {
    setError("");
    try {
      await createTravelLog(payload);
      await loadAllData();
    } catch (requestError: unknown) {
      setError(requestError instanceof Error ? requestError.message : "Unable to create trip log.");
    }
  }

  function onSelectFeature(feature: FeatureKey): void {
    setActiveFeature(feature);
    setIsMobileMenuOpen(false);
  }

  const activeView = useMemo(() => {
    if (activeFeature === "dashboard") {
      return <DashboardFeature vehicles={vehicles} bookings={bookings} travelLogs={travelLogs} />;
    }

    if (activeFeature === "bookings") {
      return <BookingPanel />;
    }

    if (activeFeature === "my-trip") {
      return (
        <MyTripFeature
          vehicles={vehicles}
          travelLogs={travelLogs}
          onCreateTravelLog={onCreateTravelLog}
        />
      );
    }

    if (activeFeature === "vehicles") {
      return <VehiclesFeature vehicles={vehicles} onCreateVehicle={onCreateVehicle} />;
    }

    if (activeFeature === "maintenance") {
      return <MaintenanceFeature vehicles={vehicles} travelLogs={travelLogs} />;
    }

    return (
      <AdminFeature
        fleetData={{ vehicles, bookings, travelLogs }}
        onRefresh={loadAllData}
      />
    );
  }, [activeFeature, bookings, travelLogs, vehicles]);

  return (
    <>
      <header className="app-header py-3 mb-3">
        <div className="container d-flex justify-content-between align-items-center gap-3 flex-wrap">
          <div className="d-flex align-items-center gap-3">
            <img src={healthWiseLogo} alt="HealthWise logo" className="app-logo" />
            <div>
              <h1 className="h3 mb-1">Fleet Manager</h1>
            </div>
          </div>

          <div className="d-none d-md-flex align-items-center justify-content-between flex-grow-1">
            <nav className="nav-menu">
              {featureTabs.map((tab, index) => (
                <div key={tab.key} className="nav-item-wrapper">
                  {index > 0 && <span className="nav-separator">|</span>}
                  {tab.key === "admin" ? (
                    <div className="nav-dropdown">
                      <button
                        type="button"
                        className={`nav-link ${activeFeature === tab.key ? "active" : ""}`}
                        onClick={() => setAdminDropdownOpen(!adminDropdownOpen)}
                      >
                        {tab.label} ▼
                      </button>
                      {adminDropdownOpen && (
                        <div className="dropdown-menu show">
                          <button
                            type="button"
                            className="dropdown-item"
                            onClick={() => {
                              onSelectFeature("admin");
                              setAdminDropdownOpen(false);
                            }}
                          >
                            Admin Panel
                          </button>
                          <button
                            type="button"
                            className="dropdown-item"
                            onClick={() => {
                              onSelectFeature("admin");
                              setAdminDropdownOpen(false);
                            }}
                          >
                            Settings
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <button
                      type="button"
                      className={`nav-link ${activeFeature === tab.key ? "active" : ""}`}
                      onClick={() => onSelectFeature(tab.key)}
                    >
                      {tab.label}
                    </button>
                  )}
                </div>
              ))}
            </nav>
            <button
              type="button"
              className="btn btn-outline-light btn-sm"
              onClick={() => setTheme((current) => (current === "light" ? "dark" : "light"))}
            >
              Theme: {theme}
            </button>
          </div>

          <div className="d-md-none w-100 mobile-header-actions">
            <div className="d-flex justify-content-between align-items-center">
              <button
                type="button"
                className="btn btn-link text-white text-decoration-none p-0"
                onClick={() => setIsMobileMenuOpen((current) => !current)}
              >
                Menu
              </button>
              <button
                type="button"
                className="btn btn-outline-light btn-sm"
                onClick={() => setTheme((current) => (current === "light" ? "dark" : "light"))}
              >
                Theme: {theme}
              </button>
            </div>

            {isMobileMenuOpen && (
              <div className="mobile-menu card mt-2">
                <div className="list-group list-group-flush">
                  {featureTabs.map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    className={`list-group-item list-group-item-action text-start ${activeFeature === tab.key ? "active" : ""}`}
                    onClick={() => onSelectFeature(tab.key)}
                  >
                    {tab.label}
                  </button>
                ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="container pb-4">
        {error && <div className="alert alert-danger">{error}</div>}
        {loading && <div className="alert alert-info">Loading...</div>}

        {activeView}
      </main>
    </>
  );
}

