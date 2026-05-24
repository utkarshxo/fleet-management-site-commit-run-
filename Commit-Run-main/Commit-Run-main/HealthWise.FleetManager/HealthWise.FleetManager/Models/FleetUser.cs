namespace HealthWise.FleetManager.Models;

public class FleetUser : IEntity
{
    public Guid Id { get; set; }
    public string FirstName { get; set; } = string.Empty;
    public string LastName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public UserRole Role { get; set; } = UserRole.Driver;
    public Guid SiteId { get; set; }
    public Site Site { get; set; } = null!;
    public string LicenceNumber { get; set; } = string.Empty;
    public DateTime? LicenceExpiry { get; set; }
    public string LicenceClass { get; set; } = string.Empty;
    public string? EmployeeId { get; set; }
    public bool IsActive { get; set; } = true;
    public string? AzureAdObjectId { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
}

