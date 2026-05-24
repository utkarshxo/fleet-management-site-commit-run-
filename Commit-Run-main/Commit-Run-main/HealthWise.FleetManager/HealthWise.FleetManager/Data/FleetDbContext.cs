using System.Text.Json;
using HealthWise.FleetManager.Models;
using Microsoft.EntityFrameworkCore.ChangeTracking;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;

namespace HealthWise.FleetManager.Data;

public class FleetDbContext(DbContextOptions<FleetDbContext> options) : DbContext(options)
{
    public DbSet<Site> Sites => Set<Site>();
    public DbSet<FleetUser> Users => Set<FleetUser>();
    public DbSet<Vehicle> Vehicles => Set<Vehicle>();
    public DbSet<Booking> Bookings => Set<Booking>();
    public DbSet<TripLog> TripLogs => Set<TripLog>();
    public DbSet<FuelReceipt> FuelReceipts => Set<FuelReceipt>();
    public DbSet<ComplianceRecord> ComplianceRecords => Set<ComplianceRecord>();
    public DbSet<SafetyAudit> SafetyAudits => Set<SafetyAudit>();
    public DbSet<SafetyAuditIssue> SafetyAuditIssues => Set<SafetyAuditIssue>();
    public DbSet<Incident> Incidents => Set<Incident>();
    public DbSet<FatigueCheck> FatigueChecks => Set<FatigueCheck>();
    public DbSet<Notification> Notifications => Set<Notification>();

    protected override void ConfigureConventions(ModelConfigurationBuilder configurationBuilder)
    {
        configurationBuilder.Properties<Enum>().HaveConversion<string>();
    }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        var stringListConverter = new ValueConverter<List<string>, string>(
            v => JsonSerializer.Serialize(v, (JsonSerializerOptions?)null),
            v => JsonSerializer.Deserialize<List<string>>(v, (JsonSerializerOptions?)null) ?? new List<string>());

        var guidListConverter = new ValueConverter<List<Guid>, string>(
            v => JsonSerializer.Serialize(v, (JsonSerializerOptions?)null),
            v => JsonSerializer.Deserialize<List<Guid>>(v, (JsonSerializerOptions?)null) ?? new List<Guid>());

        var stringListComparer = new ValueComparer<List<string>>(
            (left, right) => (left ?? new List<string>()).SequenceEqual(right ?? new List<string>()),
            list => list == null ? 0 : list.Aggregate(0, (hash, value) => HashCode.Combine(hash, value.GetHashCode())),
            list => list == null ? new List<string>() : list.ToList());

        var guidListComparer = new ValueComparer<List<Guid>>(
            (left, right) => (left ?? new List<Guid>()).SequenceEqual(right ?? new List<Guid>()),
            list => list == null ? 0 : list.Aggregate(0, (hash, value) => HashCode.Combine(hash, value.GetHashCode())),
            list => list == null ? new List<Guid>() : list.ToList());

        modelBuilder.Entity<Site>(e =>
        {
            e.HasKey(x => x.Id);
            e.HasIndex(x => x.Name);
            e.Property(x => x.Name).IsRequired().HasMaxLength(150);
            e.Property(x => x.Address).HasMaxLength(300);
            e.Property(x => x.Region).HasMaxLength(100);
            e.Property(x => x.ContactName).HasMaxLength(120);
            e.Property(x => x.ContactEmail).HasMaxLength(200);
            e.Property(x => x.ContactPhone).HasMaxLength(50);
        });

        modelBuilder.Entity<FleetUser>(e =>
        {
            e.HasKey(x => x.Id);
            e.HasIndex(x => x.Email).IsUnique();
            e.Property(x => x.FirstName).IsRequired().HasMaxLength(100);
            e.Property(x => x.LastName).IsRequired().HasMaxLength(100);
            e.Property(x => x.Email).IsRequired().HasMaxLength(200);
            e.Property(x => x.Phone).HasMaxLength(50);
            e.Property(x => x.LicenceNumber).HasMaxLength(50);
            e.Property(x => x.LicenceClass).HasMaxLength(20);
            e.Property(x => x.EmployeeId).HasMaxLength(50);
            e.Property(x => x.AzureAdObjectId).HasMaxLength(100);
            e.HasOne(x => x.Site).WithMany(x => x.Users).HasForeignKey(x => x.SiteId).OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<Vehicle>(e =>
        {
            e.HasKey(x => x.Id);
            e.HasIndex(x => x.Registration).IsUnique();
            e.HasIndex(x => x.QrCode);
            e.Property(x => x.Registration).IsRequired().HasMaxLength(20);
            e.Property(x => x.Vin).HasMaxLength(50);
            e.Property(x => x.Make).IsRequired().HasMaxLength(100);
            e.Property(x => x.Model).IsRequired().HasMaxLength(100);
            e.Property(x => x.Colour).HasMaxLength(50);
            e.Property(x => x.CostCentre).HasMaxLength(80);
            e.Property(x => x.Program).HasMaxLength(120);
            e.Property(x => x.QrCode).HasMaxLength(100);
            e.Property(x => x.PhotoUrls).HasConversion(stringListConverter).Metadata.SetValueComparer(stringListComparer);
            e.Property(x => x.Notes).HasMaxLength(2000);
            e.HasOne(x => x.Site).WithMany(x => x.Vehicles).HasForeignKey(x => x.SiteId).OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<Booking>(e =>
        {
            e.HasKey(x => x.Id);
            e.Property(x => x.OtherUserIds).HasConversion(guidListConverter).Metadata.SetValueComparer(guidListComparer);
            e.Property(x => x.Destination).HasMaxLength(300);
            e.Property(x => x.Purpose).IsRequired().HasMaxLength(500);
            e.Property(x => x.Notes).HasMaxLength(2000);
            e.Property(x => x.RecurringPattern).HasMaxLength(150);
            e.HasOne(x => x.Vehicle).WithMany(x => x.Bookings).HasForeignKey(x => x.VehicleId).OnDelete(DeleteBehavior.Restrict);
            e.HasOne(x => x.PrimaryUser).WithMany().HasForeignKey(x => x.PrimaryUserId).OnDelete(DeleteBehavior.Restrict);
            e.HasOne(x => x.RequestedBySite).WithMany().HasForeignKey(x => x.RequestedBySiteId).OnDelete(DeleteBehavior.Restrict);
            e.HasOne(x => x.ApprovedBy).WithMany().HasForeignKey(x => x.ApprovedById).OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<TripLog>(e =>
        {
            e.HasKey(x => x.Id);
            e.Property(x => x.Purpose).HasMaxLength(500);
            e.Property(x => x.Destination).HasMaxLength(300);
            e.Property(x => x.CostCentre).HasMaxLength(80);
            e.Property(x => x.Notes).HasMaxLength(2000);
            e.HasOne(x => x.Booking).WithMany().HasForeignKey(x => x.BookingId).OnDelete(DeleteBehavior.SetNull);
            e.HasOne(x => x.Vehicle).WithMany(x => x.TripLogs).HasForeignKey(x => x.VehicleId).OnDelete(DeleteBehavior.Restrict);
            e.HasOne(x => x.Driver).WithMany().HasForeignKey(x => x.DriverId).OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<FuelReceipt>(e =>
        {
            e.HasKey(x => x.Id);
            e.Property(x => x.ReceiptPhotoUrl).HasMaxLength(500);
            e.Property(x => x.FuelLitres).HasColumnType("decimal(10,2)");
            e.Property(x => x.Cost).HasColumnType("decimal(10,2)");
            e.Property(x => x.Station).HasMaxLength(150);
            e.Property(x => x.CostCentre).HasMaxLength(80);
            e.Property(x => x.AnomalyNotes).HasMaxLength(1000);
            e.HasOne(x => x.Vehicle).WithMany(x => x.FuelReceipts).HasForeignKey(x => x.VehicleId).OnDelete(DeleteBehavior.Restrict);
            e.HasOne(x => x.Trip).WithMany().HasForeignKey(x => x.TripId).OnDelete(DeleteBehavior.SetNull);
            e.HasOne(x => x.UploadedBy).WithMany().HasForeignKey(x => x.UploadedById).OnDelete(DeleteBehavior.Restrict);
            e.HasOne(x => x.ReconciledBy).WithMany().HasForeignKey(x => x.ReconciledById).OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<ComplianceRecord>(e =>
        {
            e.HasKey(x => x.Id);
            e.Property(x => x.DocumentUrl).HasMaxLength(500);
            e.Property(x => x.Notes).HasMaxLength(1000);
            e.HasOne(x => x.Vehicle).WithMany(x => x.ComplianceRecords).HasForeignKey(x => x.VehicleId).OnDelete(DeleteBehavior.Restrict);
            e.HasOne(x => x.CreatedBy).WithMany().HasForeignKey(x => x.CreatedById).OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<SafetyAudit>(e =>
        {
            e.HasKey(x => x.Id);
            e.Property(x => x.DamageDescription).HasMaxLength(1000);
            e.Property(x => x.Notes).HasMaxLength(1000);
            e.HasOne(x => x.Vehicle).WithMany(x => x.SafetyAudits).HasForeignKey(x => x.VehicleId).OnDelete(DeleteBehavior.Restrict);
            e.HasOne(x => x.InspectedBy).WithMany().HasForeignKey(x => x.InspectedById).OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<SafetyAuditIssue>(e =>
        {
            e.HasKey(x => x.Id);
            e.Property(x => x.PhotoUrls).HasConversion(stringListConverter).Metadata.SetValueComparer(stringListComparer);
            e.Property(x => x.Description).IsRequired().HasMaxLength(1000);
            e.Property(x => x.ActionRequired).HasMaxLength(1000);
            e.HasOne(x => x.Audit).WithMany().HasForeignKey(x => x.AuditId).OnDelete(DeleteBehavior.Cascade);
            e.HasOne(x => x.AssignedTo).WithMany().HasForeignKey(x => x.AssignedToId).OnDelete(DeleteBehavior.SetNull);
        });

        modelBuilder.Entity<Incident>(e =>
        {
            e.HasKey(x => x.Id);
            e.Property(x => x.PhotoUrls).HasConversion(stringListConverter).Metadata.SetValueComparer(stringListComparer);
            e.Property(x => x.Description).IsRequired().HasMaxLength(1000);
            e.Property(x => x.LocationDescription).HasMaxLength(500);
            e.Property(x => x.WitnessNotes).HasMaxLength(1000);
            e.Property(x => x.DamageAssessment).HasMaxLength(1000);
            e.Property(x => x.PoliceReportNumber).HasMaxLength(100);
            e.Property(x => x.InsuranceClaimNumber).HasMaxLength(100);
            e.HasOne(x => x.Vehicle).WithMany(x => x.Incidents).HasForeignKey(x => x.VehicleId).OnDelete(DeleteBehavior.Restrict);
            e.HasOne(x => x.Trip).WithMany().HasForeignKey(x => x.TripId).OnDelete(DeleteBehavior.SetNull);
            e.HasOne(x => x.ReportedBy).WithMany().HasForeignKey(x => x.ReportedById).OnDelete(DeleteBehavior.Restrict);
            e.HasOne(x => x.EscalatedTo).WithMany().HasForeignKey(x => x.EscalatedToId).OnDelete(DeleteBehavior.SetNull);
        });

        modelBuilder.Entity<FatigueCheck>(e =>
        {
            e.HasKey(x => x.Id);
            e.Property(x => x.Notes).HasMaxLength(1000);
            e.HasOne(x => x.Vehicle).WithMany(x => x.FatigueChecks).HasForeignKey(x => x.VehicleId).OnDelete(DeleteBehavior.Restrict);
            e.HasOne(x => x.Driver).WithMany().HasForeignKey(x => x.DriverId).OnDelete(DeleteBehavior.Restrict);
            e.HasOne(x => x.Trip).WithMany().HasForeignKey(x => x.TripId).OnDelete(DeleteBehavior.SetNull);
        });

        modelBuilder.Entity<Notification>(e =>
        {
            e.HasKey(x => x.Id);
            e.Property(x => x.Title).IsRequired().HasMaxLength(200);
            e.Property(x => x.Message).IsRequired().HasMaxLength(2000);
            e.Property(x => x.RelatedEntityType).HasMaxLength(100);
            e.HasOne(x => x.Recipient).WithMany().HasForeignKey(x => x.RecipientId).OnDelete(DeleteBehavior.Restrict);
        });
    }
}

