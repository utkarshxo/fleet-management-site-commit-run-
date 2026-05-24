namespace HealthWise.FleetManager.Models;

public class FatigueCheck : IEntity
{
    public Guid Id { get; set; }
    public Guid VehicleId { get; set; }
    public Vehicle Vehicle { get; set; } = null!;
    public Guid DriverId { get; set; }
    public FleetUser Driver { get; set; } = null!;
    public Guid? TripId { get; set; }
    public TripLog? Trip { get; set; }
    public bool QrScanned { get; set; }
    public DateTime? ScannedAt { get; set; }
    public TirednessLevel TirednessLevel { get; set; } = TirednessLevel.Alert;
    public bool FitToDrive { get; set; }
    public bool Acknowledgement { get; set; }
    public bool FlaggedForReview { get; set; }
    public string Notes { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
}

