using HealthWise.FleetManager.Data;
using HealthWise.FleetManager.Models;

namespace HealthWise.FleetManager;

public static class SeedData
{
    public static void SeedDomainData(FleetDbContext db)
    {
        if (db.Sites.Any())
        {
            return;
        }

        var now = DateTime.UtcNow;
        var darwinSite = new Site
        {
            Id = Guid.NewGuid(),
            Name = "Darwin Office",
            Address = "12 Smith St, Darwin NT",
            Region = "Northern Territory",
            Type = SiteType.Office,
            ContactName = "Lara Jenkins",
            ContactEmail = "lara.jenkins@healthwise.org",
            ContactPhone = "+61-8-5551-1200",
            IsActive = true,
            CreatedAt = now,
            UpdatedAt = now
        };

        var katherineSite = new Site
        {
            Id = Guid.NewGuid(),
            Name = "Katherine Clinic",
            Address = "44 Stuart Hwy, Katherine NT",
            Region = "Northern Territory",
            Type = SiteType.Clinic,
            ContactName = "Tom Riley",
            ContactEmail = "tom.riley@healthwise.org",
            ContactPhone = "+61-8-5551-1201",
            IsActive = true,
            CreatedAt = now,
            UpdatedAt = now
        };

        db.Sites.AddRange(darwinSite, katherineSite);

        var admin = new FleetUser
        {
            Id = Guid.NewGuid(),
            FirstName = "Priya",
            LastName = "Nair",
            Email = "priya.nair@healthwise.org",
            Phone = "+61-400-000-100",
            Role = UserRole.Admin,
            SiteId = darwinSite.Id,
            LicenceNumber = "NT-10020",
            LicenceExpiry = now.AddYears(2),
            LicenceClass = "C",
            EmployeeId = "HW-001",
            IsActive = true,
            AzureAdObjectId = "aad-priya-nair",
            CreatedAt = now,
            UpdatedAt = now
        };

        var driver = new FleetUser
        {
            Id = Guid.NewGuid(),
            FirstName = "Alex",
            LastName = "Morgan",
            Email = "alex.morgan@healthwise.org",
            Phone = "+61-400-000-101",
            Role = UserRole.Driver,
            SiteId = darwinSite.Id,
            LicenceNumber = "NT-20333",
            LicenceExpiry = now.AddYears(1),
            LicenceClass = "MR",
            EmployeeId = "HW-002",
            IsActive = true,
            AzureAdObjectId = "aad-alex-morgan",
            CreatedAt = now,
            UpdatedAt = now
        };

        var manager = new FleetUser
        {
            Id = Guid.NewGuid(),
            FirstName = "Jamie",
            LastName = "Patel",
            Email = "jamie.patel@healthwise.org",
            Phone = "+61-400-000-102",
            Role = UserRole.Manager,
            SiteId = katherineSite.Id,
            LicenceNumber = "NT-30444",
            LicenceExpiry = now.AddYears(3),
            LicenceClass = "C",
            EmployeeId = "HW-003",
            IsActive = true,
            AzureAdObjectId = "aad-jamie-patel",
            CreatedAt = now,
            UpdatedAt = now
        };

        db.Users.AddRange(admin, driver, manager);

        var vehicleOne = new Vehicle
        {
            Id = Guid.NewGuid(),
            Registration = "HW-TRK-001",
            Vin = "JTEBU5JR5N1234567",
            Make = "Toyota",
            Model = "Hilux",
            Year = 2022,
            Colour = "White",
            FuelType = FuelType.Diesel,
            CurrentOdometer = 45210,
            SiteId = darwinSite.Id,
            CostCentre = "CC-NTH-100",
            Program = "Outreach",
            Status = VehicleStatus.Available,
            QrCode = "QR-HW-TRK-001",
            PhotoUrls = ["/images/vehicles/hw-trk-001-front.jpg"],
            Notes = "Primary outreach ute.",
            IsActive = true,
            CreatedAt = now,
            UpdatedAt = now
        };

        var vehicleTwo = new Vehicle
        {
            Id = Guid.NewGuid(),
            Registration = "HW-CAR-002",
            Vin = "WV1ZZZ7HZNH765432",
            Make = "Volkswagen",
            Model = "Polo",
            Year = 2023,
            Colour = "Blue",
            FuelType = FuelType.Petrol,
            CurrentOdometer = 18544,
            SiteId = katherineSite.Id,
            CostCentre = "CC-NTH-101",
            Program = "Community Clinic",
            Status = VehicleStatus.Booked,
            QrCode = "QR-HW-CAR-002",
            PhotoUrls = ["/images/vehicles/hw-car-002-front.jpg"],
            Notes = "Used for clinic support visits.",
            IsActive = true,
            CreatedAt = now,
            UpdatedAt = now
        };

        db.Vehicles.AddRange(vehicleOne, vehicleTwo);

        var booking = new Booking
        {
            Id = Guid.NewGuid(),
            VehicleId = vehicleOne.Id,
            PrimaryUserId = driver.Id,
            OtherUserIds = [manager.Id],
            RequestedBySiteId = darwinSite.Id,
            StartDateTime = now.AddHours(-2),
            EndDateTime = now.AddHours(6),
            Destination = "Palmerston Community Centre",
            Purpose = "Community outreach visits",
            UseType = UseType.Business,
            Status = BookingStatus.Active,
            ApprovedById = admin.Id,
            ApprovedAt = now.AddHours(-3),
            Notes = "Carry health screening kits",
            IsRecurring = false,
            RecurringPattern = string.Empty,
            CreatedAt = now.AddDays(-1),
            UpdatedAt = now
        };

        db.Bookings.Add(booking);

        var tripLog = new TripLog
        {
            Id = Guid.NewGuid(),
            BookingId = booking.Id,
            VehicleId = vehicleOne.Id,
            DriverId = driver.Id,
            StartOdometer = 45124,
            EndOdometer = 45210,
            CalculatedKm = 86,
            StartDateTime = now.AddHours(-2),
            EndDateTime = now.AddHours(1),
            Destination = "Mobile clinic route A",
            Purpose = "Patient transport and supplies",
            CostCentre = "CC-NTH-100",
            UseType = UseType.Business,
            FuelAdded = true,
            Notes = "Heavy traffic near central district",
            HasIncident = false,
            Status = TripStatus.Completed,
            SyncedAt = now,
            CreatedOffline = false,
            CreatedAt = now.AddHours(-2),
            UpdatedAt = now
        };

        db.TripLogs.Add(tripLog);

        var fuelReceipt = new FuelReceipt
        {
            Id = Guid.NewGuid(),
            VehicleId = vehicleOne.Id,
            TripId = tripLog.Id,
            UploadedById = driver.Id,
            ReceiptPhotoUrl = "/receipts/2026-05-12-hwtrk001.jpg",
            OcrExtracted = true,
            FuelLitres = 20.0m,
            Cost = 48.50m,
            FuelDate = now.Date,
            Odometer = 45210,
            Station = "NT Fuel Darwin",
            CostCentre = "CC-NTH-100",
            IsReconciled = true,
            ReconciledById = admin.Id,
            ReconciledAt = now,
            AnomalyFlag = false,
            AnomalyNotes = string.Empty,
            CreatedAt = now
        };

        db.FuelReceipts.Add(fuelReceipt);

        var complianceRecord = new ComplianceRecord
        {
            Id = Guid.NewGuid(),
            VehicleId = vehicleOne.Id,
            Type = ComplianceType.Registration,
            EffectiveDate = now.Date.AddMonths(-6),
            ExpiryDate = now.Date.AddMonths(6),
            DocumentUrl = "/compliance/rego-hwtrk001.pdf",
            Status = ComplianceStatus.Current,
            ReminderSent30d = false,
            ReminderSent14d = false,
            ReminderSent7d = false,
            Notes = "Rego up to date.",
            CreatedById = admin.Id,
            CreatedAt = now,
            UpdatedAt = now
        };

        db.ComplianceRecords.Add(complianceRecord);

        var audit = new SafetyAudit
        {
            Id = Guid.NewGuid(),
            VehicleId = vehicleOne.Id,
            InspectedById = manager.Id,
            AuditDate = now.Date,
            TyresCondition = AuditResult.Pass,
            LightsCondition = AuditResult.Pass,
            BrakesCondition = AuditResult.Advisory,
            DamageNoted = true,
            DamageDescription = "Minor scratch on rear bumper.",
            FirstAidKitPresent = true,
            FirstAidKitExpiry = now.Date.AddMonths(11),
            CleanlinessRating = CleanlinessRating.Fair,
            FatigueQrVerified = true,
            OverallResult = AuditResult.Advisory,
            Notes = "Schedule cosmetic repair.",
            CreatedAt = now
        };

        db.SafetyAudits.Add(audit);

        var auditIssue = new SafetyAuditIssue
        {
            Id = Guid.NewGuid(),
            AuditId = audit.Id,
            Description = "Rear bumper scratch",
            Severity = IssueSeverity.Low,
            PhotoUrls = ["/audits/issues/hwtrk001-bumper.jpg"],
            ActionRequired = "Assess and quote body repair",
            Status = IssueStatus.Open,
            AssignedToId = admin.Id,
            ResolvedAt = null,
            CreatedAt = now
        };

        db.SafetyAuditIssues.Add(auditIssue);

        var incident = new Incident
        {
            Id = Guid.NewGuid(),
            VehicleId = vehicleTwo.Id,
            TripId = null,
            ReportedById = manager.Id,
            IncidentDate = now.AddDays(-1),
            Type = IncidentType.NearMiss,
            Description = "Near miss at clinic entry road.",
            PhotoUrls = [],
            LocationDescription = "Katherine Clinic north gate",
            WitnessNotes = "Pedestrian crossed unexpectedly.",
            DamageAssessment = "No physical damage",
            Severity = IncidentSeverity.Minor,
            InjuryInvolved = false,
            PoliceReportNumber = string.Empty,
            InsuranceClaimNumber = string.Empty,
            Status = IncidentStatus.Reported,
            EscalatedToId = admin.Id,
            CreatedAt = now,
            UpdatedAt = now
        };

        db.Incidents.Add(incident);

        var fatigueCheck = new FatigueCheck
        {
            Id = Guid.NewGuid(),
            VehicleId = vehicleOne.Id,
            DriverId = driver.Id,
            TripId = tripLog.Id,
            QrScanned = true,
            ScannedAt = now.AddHours(-2),
            TirednessLevel = TirednessLevel.Alert,
            FitToDrive = true,
            Acknowledgement = true,
            FlaggedForReview = false,
            Notes = "Driver confirmed fit to drive.",
            CreatedAt = now.AddHours(-2)
        };

        db.FatigueChecks.Add(fatigueCheck);

        var notification = new Notification
        {
            Id = Guid.NewGuid(),
            RecipientId = admin.Id,
            Type = NotificationType.BookingConfirmed,
            Title = "Booking active",
            Message = "Booking for HW-TRK-001 is now active.",
            RelatedEntityType = "Booking",
            RelatedEntityId = booking.Id,
            IsRead = false,
            Channel = NotificationChannel.InApp,
            SentAt = now,
            CreatedAt = now
        };

        db.Notifications.Add(notification);
        db.SaveChanges();
    }
}