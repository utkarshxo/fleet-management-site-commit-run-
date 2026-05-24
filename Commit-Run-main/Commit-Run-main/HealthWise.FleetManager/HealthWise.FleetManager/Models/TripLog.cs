namespace HealthWise.FleetManager.Models;

public class TripLog : IEntity
{
    public Guid Id { get; set; }
    public Guid? BookingId { get; set; }
    public Booking? Booking { get; set; }
    public Guid VehicleId { get; set; }
    public Vehicle Vehicle { get; set; } = null!;
    public Guid DriverId { get; set; }
    public FleetUser Driver { get; set; } = null!;
    public int StartOdometer { get; set; }
    public int EndOdometer { get; set; }
    public int CalculatedKm { get; set; }
    public DateTime StartDateTime { get; set; }
    public DateTime? EndDateTime { get; set; }
    public string Destination { get; set; } = string.Empty;
    public string Purpose { get; set; } = string.Empty;
    public string CostCentre { get; set; } = string.Empty;
    public UseType UseType { get; set; } = UseType.Business;
    public bool FuelAdded { get; set; }
    public string Notes { get; set; } = string.Empty;
    public bool HasIncident { get; set; }
    public TripStatus Status { get; set; } = TripStatus.InProgress;
    public DateTime? SyncedAt { get; set; }
    public bool CreatedOffline { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
}

