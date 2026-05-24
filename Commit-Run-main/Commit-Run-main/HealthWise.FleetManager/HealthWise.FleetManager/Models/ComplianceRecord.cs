namespace HealthWise.FleetManager.Models;

public class ComplianceRecord : IEntity
{
    public Guid Id { get; set; }
    public Guid VehicleId { get; set; }
    public Vehicle Vehicle { get; set; } = null!;
    public ComplianceType Type { get; set; }
    public DateTime EffectiveDate { get; set; }
    public DateTime ExpiryDate { get; set; }
    public string DocumentUrl { get; set; } = string.Empty;
    public ComplianceStatus Status { get; set; } = ComplianceStatus.Current;
    public bool ReminderSent30d { get; set; }
    public bool ReminderSent14d { get; set; }
    public bool ReminderSent7d { get; set; }
    public string Notes { get; set; } = string.Empty;
    public Guid CreatedById { get; set; }
    public FleetUser CreatedBy { get; set; } = null!;
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
}

