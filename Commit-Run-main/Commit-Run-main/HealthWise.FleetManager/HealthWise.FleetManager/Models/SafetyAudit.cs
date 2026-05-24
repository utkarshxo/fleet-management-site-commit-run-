namespace HealthWise.FleetManager.Models;

public class SafetyAudit : IEntity
{
    public Guid Id { get; set; }
    public Guid VehicleId { get; set; }
    public Vehicle Vehicle { get; set; } = null!;
    public Guid InspectedById { get; set; }
    public FleetUser InspectedBy { get; set; } = null!;
    public DateTime AuditDate { get; set; }
    public AuditResult TyresCondition { get; set; } = AuditResult.Pass;
    public AuditResult LightsCondition { get; set; } = AuditResult.Pass;
    public AuditResult BrakesCondition { get; set; } = AuditResult.Pass;
    public bool DamageNoted { get; set; }
    public string DamageDescription { get; set; } = string.Empty;
    public bool FirstAidKitPresent { get; set; }
    public DateTime? FirstAidKitExpiry { get; set; }
    public CleanlinessRating CleanlinessRating { get; set; } = CleanlinessRating.Good;
    public bool FatigueQrVerified { get; set; }
    public AuditResult OverallResult { get; set; } = AuditResult.Pass;
    public string Notes { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
}

