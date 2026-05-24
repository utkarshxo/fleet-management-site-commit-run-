import type { Vehicle } from "../../api";
import { VEHICLE_STATUS_CONFIG } from "../shared/status";

// ── Image mapping ─────────────────────────────────────────────────────────────

const MAKE_IMAGES: Record<string, string> = {
  toyota:     "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=640&q=80",
  ford:       "https://images.unsplash.com/photo-1612825173281-9a193378527e?w=640&q=80",
  volkswagen: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=640&q=80",
  vw:         "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=640&q=80",
  honda:      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=640&q=80",
  nissan:     "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=640&q=80",
  mitsubishi: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=640&q=80",
  subaru:     "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=640&q=80",
  isuzu:      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=640&q=80",
  hyundai:    "https://images.unsplash.com/photo-1605559424843-9073c6e4e54a?w=640&q=80",
  kia:        "https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=640&q=80",
  mazda:      "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=640&q=80",
  mercedes:   "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=640&q=80",
  bmw:        "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=640&q=80",
  chevrolet:  "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=640&q=80",
  holden:     "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=640&q=80",
};

const TRUCK_IMG   = "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=640&q=80";
const VAN_IMG     = "https://images.unsplash.com/photo-1566933293069-b55c7f326dd4?w=640&q=80";
const SUV_IMG     = "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=640&q=80";
const DEFAULT_IMG = "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=640&q=80";

function getVehicleImageUrl(make: string, model: string): string {
  const mk = make.toLowerCase().trim();
  const md = model.toLowerCase().trim();
  if (MAKE_IMAGES[mk]) return MAKE_IMAGES[mk];
  if (/hilux|ranger|navara|triton|bt-50|d-max|colorado|ute|pickup|truck|f-150|f150/i.test(md)) return TRUCK_IMG;
  if (/transit|hiace|sprinter|van|commuter|bus|transporter/i.test(md)) return VAN_IMG;
  if (/prado|fortuner|land|cruiser|patrol|pajero|everest|territory|4wd|suv|cr-v|rav4|x-trail/i.test(md)) return SUV_IMG;
  return DEFAULT_IMG;
}

// ── Icons ─────────────────────────────────────────────────────────────────────

function CarIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 20 20" fill="#9CA3AF" style={{ flexShrink: 0 }}>
      <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
      <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-.684.316l-2 2A1 1 0 0011 10v4a1 1 0 001 1h2.05a2.5 2.5 0 014.9 0H19a1 1 0 001-1V8a1 1 0 00-.684-.949l-3-1A1 1 0 0015 7h-1z" />
    </svg>
  );
}

function OdometerIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 20 20" fill="#9CA3AF" style={{ flexShrink: 0 }}>
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
    </svg>
  );
}

// ── Component ─────────────────────────────────────────────────────────────────

interface VehicleCardProps {
  vehicle: Vehicle;
  onBook?: (vehicle: Vehicle) => void;
  onDetails?: (vehicle: Vehicle) => void;
}

export default function VehicleCard({ vehicle, onBook, onDetails }: VehicleCardProps) {
  const status = VEHICLE_STATUS_CONFIG[vehicle.status] ?? VEHICLE_STATUS_CONFIG[3];
  const isBookable = vehicle.status === 0;
  const imageUrl = getVehicleImageUrl(vehicle.make, vehicle.model);

  return (
    <div className="card h-100 shadow-sm border-0 vehicle-card-hover">

      {/* Image */}
      <div className="vehicle-card-img-wrap position-relative">
        <img
          src={imageUrl}
          alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
          className="vehicle-card-img"
          onError={(e) => { (e.currentTarget as HTMLImageElement).src = DEFAULT_IMG; }}
        />
        {/* Status badge — white bg with matching text colour so it reads on any photo */}
        <span
          className="position-absolute top-0 end-0 m-2 px-2 py-1 rounded-pill fw-semibold"
          style={{ fontSize: "11px", background: status.bg, color: status.color }}
        >
          {status.label}
        </span>
      </div>

      {/* Body */}
      <div className="card-body d-flex flex-column pb-2">
        <h5 className="card-title mb-0 text-capitalize" style={{ fontSize: "13px", fontWeight: 500, color: "#1F2937" }}>
          {vehicle.colour} {vehicle.model}
        </h5>
        <p className="mb-3" style={{ fontSize: "11px", color: "#9CA3AF", marginTop: 2 }}>
          {vehicle.year} {vehicle.make} {vehicle.model}
        </p>

        {/* Info rows */}
        <div className="d-flex flex-column gap-1 mb-3 flex-grow-1">
          <div className="d-flex align-items-center gap-2" style={{ fontSize: "12px", color: "#6B7280" }}>
            <CarIcon />
            <span>{vehicle.registrationNumber} &bull; {vehicle.colour}</span>
          </div>
          <div className="d-flex align-items-center gap-2" style={{ fontSize: "12px", color: "#6B7280" }}>
            <OdometerIcon />
            <span>{Number(vehicle.currentOdometer).toLocaleString()} km</span>
          </div>
        </div>

        {/* Action buttons */}
        <div className="d-flex gap-2">
          <button
            className="btn btn-outline-secondary btn-sm flex-grow-1"
            style={{ fontSize: "11px", fontWeight: 400 }}
            onClick={() => onDetails?.(vehicle)}
          >
            Details
          </button>
          <button
            className="btn btn-sm flex-grow-1"
            style={{
              fontSize: "11px",
              fontWeight: 400,
              background: isBookable ? "#0891B2" : "#E5E7EB",
              color: isBookable ? "#fff" : "#9CA3AF",
              border: "none",
              cursor: isBookable ? "pointer" : "not-allowed",
            }}
            disabled={!isBookable}
            onClick={() => isBookable && onBook?.(vehicle)}
          >
            Book
          </button>
        </div>
      </div>
    </div>
  );
}
