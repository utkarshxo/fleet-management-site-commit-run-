namespace HealthWise.FleetManager.Models;

public class Booking : IEntity
{
    public Guid Id { get; set; }
    public Guid VehicleId { get; set; }
    public Vehicle Vehicle { get; set; } = null!;
    public Guid PrimaryUserId { get; set; }
    public FleetUser PrimaryUser { get; set; } = null!;
    public List<Guid> OtherUserIds { get; set; } = new();
    public Guid RequestedBySiteId { get; set; }
    public Site RequestedBySite { get; set; } = null!;
    public DateTime StartDateTime { get; set; }
    public DateTime EndDateTime { get; set; }
    public string Destination { get; set; } = string.Empty;
    public string Purpose { get; set; } = string.Empty;
    public UseType UseType { get; set; } = UseType.Business;
    public BookingStatus Status { get; set; } = BookingStatus.Pending;
    public Guid? ApprovedById { get; set; }
    public FleetUser? ApprovedBy { get; set; }
    public DateTime? ApprovedAt { get; set; }
    public string Notes { get; set; } = string.Empty;
    public bool IsRecurring { get; set; }
    public string RecurringPattern { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
}
