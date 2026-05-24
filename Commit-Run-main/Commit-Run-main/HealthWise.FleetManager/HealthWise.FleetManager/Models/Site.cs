namespace HealthWise.FleetManager.Models;

public class Site : IEntity
{
    public Guid Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Address { get; set; } = string.Empty;
    public string Region { get; set; } = string.Empty;
    public SiteType Type { get; set; } = SiteType.Office;
    public string ContactName { get; set; } = string.Empty;
    public string ContactEmail { get; set; } = string.Empty;
    public string ContactPhone { get; set; } = string.Empty;
    public bool IsActive { get; set; } = true;
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }

    public ICollection<FleetUser> Users { get; set; } = new List<FleetUser>();
    public ICollection<Vehicle> Vehicles { get; set; } = new List<Vehicle>();
}

