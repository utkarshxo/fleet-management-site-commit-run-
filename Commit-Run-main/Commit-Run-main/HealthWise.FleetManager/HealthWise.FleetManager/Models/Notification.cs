namespace HealthWise.FleetManager.Models;

public class Notification : IEntity
{
    public Guid Id { get; set; }
    public Guid RecipientId { get; set; }
    public FleetUser Recipient { get; set; } = null!;
    public NotificationType Type { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Message { get; set; } = string.Empty;
    public string RelatedEntityType { get; set; } = string.Empty;
    public Guid? RelatedEntityId { get; set; }
    public bool IsRead { get; set; }
    public NotificationChannel Channel { get; set; } = NotificationChannel.InApp;
    public DateTime? SentAt { get; set; }
    public DateTime CreatedAt { get; set; }
}

