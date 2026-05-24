namespace HealthWise.FleetManager.Models;

public class Incident : IEntity
{
    public Guid Id { get; set; }
    public Guid VehicleId { get; set; }
    public Vehicle Vehicle { get; set; } = null!;
    public Guid? TripId { get; set; }
    public TripLog? Trip { get; set; }
    public Guid ReportedById { get; set; }
    public FleetUser ReportedBy { get; set; } = null!;
    public DateTime IncidentDate { get; set; }
    public IncidentType Type { get; set; }
    public string Description { get; set; } = string.Empty;
    public List<string> PhotoUrls { get; set; } = new();
    public string LocationDescription { get; set; } = string.Empty;
    public string WitnessNotes { get; set; } = string.Empty;
    public string DamageAssessment { get; set; } = string.Empty;
    public IncidentSeverity Severity { get; set; } = IncidentSeverity.Minor;
    public bool InjuryInvolved { get; set; }
    public string PoliceReportNumber { get; set; } = string.Empty;
    public string InsuranceClaimNumber { get; set; } = string.Empty;
    public IncidentStatus Status { get; set; } = IncidentStatus.Reported;
    public Guid? EscalatedToId { get; set; }
    public FleetUser? EscalatedTo { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
}

