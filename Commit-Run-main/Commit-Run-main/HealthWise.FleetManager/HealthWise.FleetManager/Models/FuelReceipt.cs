namespace HealthWise.FleetManager.Models;

public class FuelReceipt : IEntity
{
    public Guid Id { get; set; }
    public Guid VehicleId { get; set; }
    public Vehicle Vehicle { get; set; } = null!;
    public Guid? TripId { get; set; }
    public TripLog? Trip { get; set; }
    public Guid UploadedById { get; set; }
    public FleetUser UploadedBy { get; set; } = null!;
    public string ReceiptPhotoUrl { get; set; } = string.Empty;
    public bool OcrExtracted { get; set; }
    public decimal FuelLitres { get; set; }
    public decimal Cost { get; set; }
    public DateTime FuelDate { get; set; }
    public int Odometer { get; set; }
    public string Station { get; set; } = string.Empty;
    public string CostCentre { get; set; } = string.Empty;
    public bool IsReconciled { get; set; }
    public Guid? ReconciledById { get; set; }
    public FleetUser? ReconciledBy { get; set; }
    public DateTime? ReconciledAt { get; set; }
    public bool AnomalyFlag { get; set; }
    public string AnomalyNotes { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
}

