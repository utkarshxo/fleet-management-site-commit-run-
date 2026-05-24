namespace HealthWise.FleetManager.Models;

public class Vehicle : IEntity
{
    public Guid Id { get; set; }
    public string Registration { get; set; } = string.Empty;
    public string Vin { get; set; } = string.Empty;
    public string Make { get; set; } = string.Empty;
    public string Model { get; set; } = string.Empty;
    public int Year { get; set; }
    public string Colour { get; set; } = string.Empty;
    public VehicleType VehicleType { get; set; } = VehicleType.Other;
    public FuelType FuelType { get; set; } = FuelType.Diesel;
    public int CurrentOdometer { get; set; }
    public Guid SiteId { get; set; }
    public Site Site { get; set; } = null!;
    public string CostCentre { get; set; } = string.Empty;
    public string Program { get; set; } = string.Empty;
    public VehicleStatus Status { get; set; } = VehicleStatus.Available;
    public string QrCode { get; set; } = string.Empty;
    public List<string> PhotoUrls { get; set; } = new();
    public string Notes { get; set; } = string.Empty;
    public bool IsActive { get; set; } = true;
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }

    public ICollection<Booking> Bookings { get; set; } = new List<Booking>();
    public ICollection<TripLog> TripLogs { get; set; } = new List<TripLog>();
    public ICollection<FuelReceipt> FuelReceipts { get; set; } = new List<FuelReceipt>();
    public ICollection<ComplianceRecord> ComplianceRecords { get; set; } = new List<ComplianceRecord>();
    public ICollection<SafetyAudit> SafetyAudits { get; set; } = new List<SafetyAudit>();
    public ICollection<Incident> Incidents { get; set; } = new List<Incident>();
    public ICollection<FatigueCheck> FatigueChecks { get; set; } = new List<FatigueCheck>();
}
