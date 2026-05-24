namespace HealthWise.FleetManager.Models;

public class SafetyAuditIssue : IEntity
{
    public Guid Id { get; set; }
    public Guid AuditId { get; set; }
    public SafetyAudit Audit { get; set; } = null!;
    public string Description { get; set; } = string.Empty;
    public IssueSeverity Severity { get; set; } = IssueSeverity.Low;
    public List<string> PhotoUrls { get; set; } = new();
    public string ActionRequired { get; set; } = string.Empty;
    public IssueStatus Status { get; set; } = IssueStatus.Open;
    public Guid? AssignedToId { get; set; }
    public FleetUser? AssignedTo { get; set; }
    public DateTime? ResolvedAt { get; set; }
    public DateTime CreatedAt { get; set; }
}

