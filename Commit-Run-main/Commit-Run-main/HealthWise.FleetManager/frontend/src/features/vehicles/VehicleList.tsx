import { useState, useMemo } from "react";
import type { Vehicle } from "../../api";
import { VEHICLE_STATUS_CONFIG as STATUS_CONFIG } from "../shared/status";

// ── Sort config ───────────────────────────────────────────────────────────────

type SortKey = "vehicle" | "registrationNumber" | "year" | "colour" | "currentOdometer" | "status";
type SortDir = "asc" | "desc";

const PAGE_SIZE = 5;

function sortVehicles(vehicles: Vehicle[], key: SortKey, dir: SortDir): Vehicle[] {
  return [...vehicles].sort((a, b) => {
    let valA: string | number;
    let valB: string | number;

    if (key === "vehicle") {
      valA = `${a.make} ${a.model}`.toLowerCase();
      valB = `${b.make} ${b.model}`.toLowerCase();
    } else if (key === "colour") {
      valA = a.colour.toLowerCase();
      valB = b.colour.toLowerCase();
    } else {
      valA = a[key] as string | number;
      valB = b[key] as string | number;
    }

    if (valA < valB) return dir === "asc" ? -1 : 1;
    if (valA > valB) return dir === "asc" ? 1 : -1;
    return 0;
  });
}

// ── Sort icon ─────────────────────────────────────────────────────────────────

function SortIcon({ active, dir }: { active: boolean; dir: SortDir }) {
  const color = active ? "#fff" : "rgba(255,255,255,0.45)";
  if (!active) return <span style={{ fontSize: "10px", color, lineHeight: 1, userSelect: "none" }}>↑↓</span>;
  return <span style={{ fontSize: "10px", color, lineHeight: 1, userSelect: "none" }}>{dir === "asc" ? "↑" : "↓"}</span>;
}

// ── Column definitions ────────────────────────────────────────────────────────

interface ColDef {
  label: string;
  sortKey?: SortKey;
  cls: string;
}

const COLUMNS: ColDef[] = [
  { label: "Vehicle",      sortKey: "vehicle",              cls: "px-4 py-2" },
  { label: "Registration", sortKey: "registrationNumber",   cls: "py-2" },
  { label: "Year",         sortKey: "year",                 cls: "py-2" },
  { label: "Colour",       sortKey: "colour",               cls: "py-2" },
  { label: "Odometer",     sortKey: "currentOdometer",      cls: "py-2" },
  { label: "Status",       sortKey: "status",               cls: "py-2" },
  { label: "Actions",                                        cls: "py-2 text-end pe-4" },
];

// ── Component ─────────────────────────────────────────────────────────────────

interface VehicleListProps {
  vehicles: Vehicle[];
  onBook?: (vehicle: Vehicle) => void;
  onDetails?: (vehicle: Vehicle) => void;
}

export default function VehicleList({ vehicles, onBook, onDetails }: VehicleListProps) {
  const [page, setPage] = useState(1);
  const [sortKey, setSortKey] = useState<SortKey>("vehicle");
  const [sortDir, setSortDir] = useState<SortDir>("asc");

  function handleSort(key: SortKey) {
    if (key === sortKey) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
    setPage(1);
  }

  const sorted = useMemo(() => sortVehicles(vehicles, sortKey, sortDir), [vehicles, sortKey, sortDir]);

  if (vehicles.length === 0) {
    return (
      <div className="text-center text-body-secondary py-5 border rounded-3">
        No vehicles found.
      </div>
    );
  }

  const totalPages = Math.ceil(sorted.length / PAGE_SIZE);
  const start = (page - 1) * PAGE_SIZE;
  const pageVehicles = sorted.slice(start, start + PAGE_SIZE);

  function goTo(p: number) {
    setPage(Math.max(1, Math.min(p, totalPages)));
  }

  function pageNumbers(): (number | "…")[] {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    const pages: (number | "…")[] = [1];
    if (page > 3) pages.push("…");
    for (let p = Math.max(2, page - 1); p <= Math.min(totalPages - 1, page + 1); p++) pages.push(p);
    if (page < totalPages - 2) pages.push("…");
    pages.push(totalPages);
    return pages;
  }

  return (
    <div className="card shadow-sm border-0 rounded-3 overflow-hidden">
      <table className="table table-hover align-middle mb-0">

        {/* ── Header ── */}
        <thead>
          <tr>
            {COLUMNS.map((col) => (
              <th
                key={col.label}
                className={`${col.cls} border-0`}
                style={{ fontSize: "11.5px", fontWeight: 500, color: "#fff", whiteSpace: "nowrap", background: "#3B1F6E", borderBottom: "2px solid #2D1657" }}
              >
                {col.sortKey ? (
                  <button
                    type="button"
                    onClick={() => handleSort(col.sortKey!)}
                    style={{
                      background: "none", border: "none", padding: 0, cursor: "pointer",
                      color: "inherit", fontSize: "inherit", fontWeight: "inherit",
                      display: "inline-flex", alignItems: "center", gap: 4,
                    }}
                  >
                    {col.label}
                    <SortIcon active={sortKey === col.sortKey} dir={sortDir} />
                  </button>
                ) : col.label}
              </th>
            ))}
          </tr>
        </thead>

        {/* ── Rows ── */}
        <tbody>
          {pageVehicles.map((vehicle) => {
            const status = STATUS_CONFIG[vehicle.status] ?? STATUS_CONFIG[3];
            const isBookable = vehicle.status === 0;
            return (
              <tr key={vehicle.id} style={{ borderTop: "1px solid #F3F4F6", fontSize: "12px", color: "#4B5563" }}>

                {/* Vehicle */}
                <td className="px-4 py-2">
                  <div style={{ fontWeight: 500, color: "#1F2937", fontSize: "12px" }} className="text-capitalize">
                    {vehicle.colour} {vehicle.model}
                  </div>
                  <div style={{ fontSize: "11px", color: "#9CA3AF", marginTop: 1 }}>{vehicle.make}</div>
                </td>

                {/* Registration */}
                <td className="py-2">
                  <span className="font-monospace" style={{ fontSize: "11px", color: "#6B7280" }}>
                    {vehicle.registrationNumber}
                  </span>
                </td>

                {/* Year */}
                <td className="py-2" style={{ fontSize: "12px", color: "#6B7280" }}>{vehicle.year}</td>

                {/* Colour */}
                <td className="py-2">
                  <div className="d-flex align-items-center gap-2">
                    <span
                      className="rounded-circle border"
                      style={{ width: 11, height: 11, display: "inline-block", background: vehicle.colour.toLowerCase(), flexShrink: 0 }}
                    />
                    <span style={{ fontSize: "12px", color: "#6B7280" }}>{vehicle.colour}</span>
                  </div>
                </td>

                {/* Odometer */}
                <td className="py-2" style={{ fontSize: "12px", color: "#6B7280" }}>
                  {Number(vehicle.currentOdometer).toLocaleString()} km
                </td>

                {/* Status */}
                <td className="py-2">
                  <span
                    className="px-2 py-1 rounded-pill"
                    style={{ fontSize: "11px", fontWeight: 500, background: status.bg, color: status.color }}
                  >
                    {status.label}
                  </span>
                </td>

                {/* Actions */}
                <td className="py-2 text-end pe-4">
                  <div className="d-flex justify-content-end gap-2">
                    <button
                      className="btn btn-outline-secondary btn-sm"
                      style={{ fontSize: "11px", padding: "2px 10px", fontWeight: 400 }}
                      onClick={() => onDetails?.(vehicle)}
                    >
                      Details
                    </button>
                    <button
                      className="btn btn-sm"
                      style={{
                        fontSize: "11px", padding: "2px 10px", fontWeight: 400,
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
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* ── Pager ── */}
      <div
        className="d-flex align-items-center justify-content-between px-4 py-3"
        style={{ borderTop: "1px solid #F3F4F6", background: "#FAFAFA" }}
      >
        <span style={{ fontSize: "12px", color: "#6B7280" }}>
          Showing {start + 1}–{Math.min(start + PAGE_SIZE, sorted.length)} of {sorted.length} vehicles
        </span>

        <div className="d-flex align-items-center gap-1">
          <button
            className="btn btn-sm btn-outline-secondary"
            style={{ padding: "2px 10px", fontSize: "12px" }}
            disabled={page === 1}
            onClick={() => goTo(page - 1)}
          >
            ‹ Prev
          </button>

          {pageNumbers().map((p, i) =>
            p === "…" ? (
              <span key={`ellipsis-${i}`} style={{ padding: "0 4px", color: "#9CA3AF", fontSize: "12px" }}>…</span>
            ) : (
              <button
                key={p}
                className="btn btn-sm"
                style={{
                  padding: "2px 10px", fontSize: "12px", minWidth: 32,
                  background: page === p ? "#3B1F6E" : "transparent",
                  color: page === p ? "#fff" : "#374151",
                  border: page === p ? "none" : "1px solid #D1D5DB",
                  borderRadius: 6,
                }}
                onClick={() => goTo(p)}
              >
                {p}
              </button>
            )
          )}

          <button
            className="btn btn-sm btn-outline-secondary"
            style={{ padding: "2px 10px", fontSize: "12px" }}
            disabled={page === totalPages}
            onClick={() => goTo(page + 1)}
          >
            Next ›
          </button>
        </div>
      </div>
    </div>
  );
}
