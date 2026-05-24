namespace HealthWise.FleetManager.Models;

public enum UserRole
{
    Driver,
    Admin,
    Manager,
    SuperAdmin
}

public enum SiteType
{
    Office,
    Clinic,
    Depot,
    Other
}

public enum FuelType
{
    Petrol,
    Diesel,
    Hybrid,
    Electric
}

public enum VehicleType
{
    Sedan,
    Suv,
    Van,
    Utility,
    Bus,
    Truck,
    Other
}

public enum VehicleStatus
{
    Available,
    Booked,
    InService,
    OutOfAction,
    UnderMaintenance = InService,
    Retired = OutOfAction
}

public enum BookingStatus
{
    Pending,
    Approved,
    Active,
    Completed,
    Cancelled,
    Confirmed = Approved
}

public enum UseType
{
    Business,
    Private
}

public enum TripStatus
{
    InProgress,
    Completed,
    Flagged
}

public enum ComplianceType
{
    Registration,
    Insurance,
    Service,
    SafetyInspection,
    RoadSideAssistance
}

public enum ComplianceStatus
{
    Current,
    ExpiringSoon,
    Expired,
    Overdue
}

public enum AuditResult
{
    Pass,
    Advisory,
    Fail
}

public enum CleanlinessRating
{
    Good,
    Fair,
    Poor
}

public enum IssueSeverity
{
    Low,
    Medium,
    High,
    Critical
}

public enum IssueStatus
{
    Open,
    InProgress,
    Resolved
}

public enum IncidentType
{
    Collision,
    NearMiss,
    Breakdown,
    Theft,
    Other
}

public enum IncidentSeverity
{
    Minor,
    Moderate,
    Major,
    Critical
}

public enum IncidentStatus
{
    Reported,
    UnderReview,
    Resolved,
    Closed
}

public enum TirednessLevel
{
    Alert,
    SlightlyTired,
    Tired,
    VeryTired
}

public enum NotificationType
{
    ComplianceAlert,
    BookingConfirmed,
    AuditDue,
    IncidentEscalated,
    FuelAnomaly,
    FatigueFlag
}

public enum NotificationChannel
{
    InApp,
    Email,
    TeamsWebhook
}
