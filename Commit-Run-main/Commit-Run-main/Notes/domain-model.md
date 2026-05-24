# HealthWISE Fleet Management System — Domain Model

## Overview

This domain model represents the core entities, relationships, value objects, and aggregate roots for the HealthWISE Fleet Management System. The system replaces fragmented tools (Outlook calendars, spreadsheets, paper forms) with a single source of truth for multi-site NGO fleet operations.

**Design constraints:**
- No live GPS tracking or invasive staff surveillance
- Offline-first capability for regional/low-connectivity areas
- Multi-site, cross-site visibility
- Role-based access control
- Microsoft 365 integration compatible

---

## Core Domain Entities

---

### 1. Site Management

**Site**
| Property | Type | Notes |
|---|---|---|
| id | UUID | PK |
| name | string | e.g. "Darwin Office" |
| address | string | |
| region | string | e.g. "Northern Territory" |
| type | enum | Office / Clinic / Depot / Other |
| contactName | string | Site manager |
| contactEmail | string | |
| contactPhone | string | |
| isActive | boolean | |
| createdAt | timestamp | |
| updatedAt | timestamp | |

> The system is designed for geo-distributed fleet operations with multi-site visibility and cross-site bookings.

---

### 2. User / Staff Management

**User**
| Property | Type | Notes |
|---|---|---|
| id | UUID | PK |
| firstName | string | |
| lastName | string | |
| email | string | Unique — used for M365 SSO |
| phone | string | |
| role | enum | Driver / Admin / Manager / SuperAdmin |
| siteId | UUID | FK → Site |
| licenceNumber | string | |
| licenceExpiry | date | |
| licenceClass | string | e.g. "C", "MR", "HR" |
| employeeId | string | Optional |
| isActive | boolean | |
| azureAdObjectId | string | For Microsoft SSO |
| createdAt | timestamp | |
| updatedAt | timestamp | |

**Roles (enum)**
- `Driver` — book vehicle, submit trips, upload fuel receipts
- `Admin` — manage vehicles, reconcile fuel, compliance
- `Manager` — reporting, approvals, cross-site visibility
- `SuperAdmin` — system configuration, all sites

---

### 3. Vehicle Management

**Vehicle**
| Property | Type | Notes |
|---|---|---|
| id | UUID | PK |
| registration | string | Unique |
| vin | string | Vehicle Identification Number |
| make | string | e.g. "Toyota" |
| model | string | e.g. "HiLux" |
| year | integer | |
| colour | string | |
| vehicleType | enum | Sedan / Suv / Van / Utility / Bus / Truck / Other |
| fuelType | enum | Petrol / Diesel / Hybrid / Electric |
| currentOdometer | integer | km |
| siteId | UUID | FK → Site (assigned location) |
| costCentre | string | Funding/program code |
| program | string | Associated program/project |
| status | enum | Available / Booked / InService / OutOfAction |
| qrCode | string | Unique QR identifier per vehicle |
| photoUrls | string[] | Vehicle photos |
| notes | string | |
| isActive | boolean | |
| createdAt | timestamp | |
| updatedAt | timestamp | |

**VehicleStatus (enum)**
- `Available` — ready to book
- `Booked` — active booking in place
- `InService` — undergoing maintenance/service
- `OutOfAction` — unfit for use

---

### 4. Booking & Scheduling

**Booking**
| Property | Type | Notes |
|---|---|---|
| id | UUID | PK |
| vehicleId | UUID | FK → Vehicle |
| primaryUserId | UUID | FK → User |
| otherUserIds | UUID | comma separated list |
| requestedBySiteId | UUID | FK → Site (originating site) |
| startDateTime | timestamp | |
| endDateTime | timestamp | |
| destination | string | |
| purpose | string | Trip purpose description |
| useType | enum | Business / Private |
| status | enum | Pending / Approved / Active / Completed / Cancelled |
| approvedById | UUID | FK → User (Manager/Admin) |
| approvedAt | timestamp | |
| notes | string | |
| isRecurring | boolean | |
| recurringPattern | string | cron-style pattern (optional) |
| createdAt | timestamp | |
| updatedAt | timestamp | |

**BookingStatus (enum)**
- `Pending` — awaiting approval
- `Approved` — confirmed, not yet started
- `Active` — vehicle currently in use
- `Completed` — trip finished
- `Cancelled` — booking cancelled

**Smart Booking Rules:**
- Cannot book a vehicle with expired registration or insurance
- Cannot book a vehicle with status `InService` or `OutOfAction`
- Cannot create overlapping bookings for the same vehicle
- Warn if driver licence is expired or unverified
- Warn if vehicle is due for servicing within booking window

**Vehicle Search & Availability:**
Users can search for available vehicles across a site using the endpoint:
```
GET /api/bookings/available-vehicles?siteId={siteId}&vehicleType={type}&startDateTime={start}&endDateTime={end}
```
This returns all vehicles matching:
- Assigned to the requested site
- Of the specified vehicle type
- With status `Available` (not `InService` or `OutOfAction`)
- No active/pending bookings overlapping the requested time window
Results are ordered by make/model for easy browsing.

---

### 5. Trip Logbook

**TripLog**
| Property | Type | Notes |
|---|---|---|
| id | UUID | PK |
| bookingId | UUID | FK → Booking (nullable for unplanned trips) |
| vehicleId | UUID | FK → Vehicle |
| driverId | UUID | FK → User |
| startOdometer | integer | km — recorded at trip start |
| endOdometer | integer | km — recorded at trip end |
| calculatedKm | integer | Auto: endOdometer - startOdometer |
| startDateTime | timestamp | |
| endDateTime | timestamp | |
| destination | string | |
| purpose | string | |
| costCentre | string | |
| useType | enum | Business / Private |
| fuelAdded | boolean | |
| notes | string | Driver notes |
| hasIncident | boolean | Flag for incident during trip |
| status | enum | InProgress / Completed / Flagged |
| syncedAt | timestamp | For offline sync tracking |
| createdOffline | boolean | Was this created without connectivity |
| createdAt | timestamp | |
| updatedAt | timestamp | |

**Automated Checks:**
- Auto-calculate kilometres from odometer readings
- Detect odometer inconsistencies (end < start, large gaps)
- Detect missing trips against booking records

---

### 6. Fuel Receipt & Reconciliation

**FuelReceipt**
| Property | Type | Notes |
|---|---|---|
| id | UUID | PK |
| vehicleId | UUID | FK → Vehicle |
| tripId | UUID | FK → TripLog (nullable) |
| uploadedById | UUID | FK → User |
| receiptPhotoUrl | string | Uploaded image |
| ocrExtracted | boolean | Was OCR used |
| fuelLitres | decimal | Litres added |
| cost | decimal | Dollar amount |
| fuelDate | date | Date on receipt |
| odometer | integer | Odometer at fill |
| station | string | Fuel station name (optional) |
| costCentre | string | |
| isReconciled | boolean | Admin reconciliation flag |
| reconciledById | UUID | FK → User (Admin) |
| reconciledAt | timestamp | |
| anomalyFlag | boolean | System-flagged as unusual |
| anomalyNotes | string | |
| createdAt | timestamp | |

**Fuel Anomaly Rules:**
- Flag if fuel litres exceed tank capacity
- Flag if odometer at fill is inconsistent with trip log
- Flag excessive fuel cost vs. litres ratio
- Alert on sudden spike in fuel consumption per vehicle

---

### 7. Compliance Management

**ComplianceRecord**
| Property | Type | Notes |
|---|---|---|
| id | UUID | PK |
| vehicleId | UUID | FK → Vehicle |
| type | enum | Registration / Insurance / Service / SafetyInspection / Road side assistance |
| effectiveDate | date | Start/issue date |
| expiryDate | date | |
| documentUrl | string | Stored PDF/image |
| status | enum | Current / ExpiringSoon / Expired / Overdue |
| reminderSent30d | boolean | |
| reminderSent14d | boolean | |
| reminderSent7d | boolean | |
| notes | string | |
| createdById | UUID | FK → User |
| createdAt | timestamp | |
| updatedAt | timestamp | |

**ComplianceType (enum)**
- `Registration` — vehicle rego expiry
- `Insurance` — insurance policy expiry
- `Service` — scheduled mechanical service
- `SafetyInspection` — roadworthy/safety check
- `RoadSideAssistance` — Road side assistance

**Alert Thresholds:**
- 30 days — early warning notification
- 14 days — escalation to Admin
- 7 days — escalation to Manager
- 0 days (expired) — vehicle blocked from booking

---

### 8. Monthly Safety Audit

**SafetyAudit**
| Property | Type | Notes |
|---|---|---|
| id | UUID | PK |
| vehicleId | UUID | FK → Vehicle |
| inspectedById | UUID | FK → User |
| auditDate | date | |
| tyresCondition | enum | Pass / Advisory / Fail |
| lightsCondition | enum | Pass / Advisory / Fail |
| brakesCondition | enum | Pass / Advisory / Fail |
| damageNoted | boolean | |
| damageDescription | string | |
| firstAidKitPresent | boolean | |
| firstAidKitExpiry | date | |
| cleanlinessRating | enum | Good / Fair / Poor |
| fatigueQrVerified | boolean | |
| overallResult | enum | Pass / Advisory / Fail |
| notes | string | |
| createdAt | timestamp | |

**SafetyAuditIssue**
| Property | Type | Notes |
|---|---|---|
| id | UUID | PK |
| auditId | UUID | FK → SafetyAudit |
| description | string | |
| severity | enum | Low / Medium / High / Critical |
| photoUrls | string[] | |
| actionRequired | string | |
| status | enum | Open / InProgress / Resolved |
| assignedToId | UUID | FK → User |
| resolvedAt | timestamp | |
| createdAt | timestamp | |

---

### 9. Incident & Crash Reporting

**Incident**
| Property | Type | Notes |
|---|---|---|
| id | UUID | PK |
| vehicleId | UUID | FK → Vehicle |
| tripId | UUID | FK → TripLog (nullable) |
| reportedById | UUID | FK → User |
| incidentDate | timestamp | |
| type | enum | Collision / NearMiss / Breakdown / Theft / Other |
| description | string | |
| photoUrls | string[] | |
| locationDescription | string | Text description (no GPS tracking) |
| witnessNotes | string | |
| damageAssessment | string | |
| severity | enum | Minor / Moderate / Major / Critical |
| injuryInvolved | boolean | |
| policeReportNumber | string | Optional |
| insuranceClaimNumber | string | Optional |
| status | enum | Reported / UnderReview / Resolved / Closed |
| escalatedToId | UUID | FK → User (Manager) |
| createdAt | timestamp | |
| updatedAt | timestamp | |

---

### 10. Fatigue Management

**FatigueCheck**
| Property | Type | Notes |
|---|---|---|
| id | UUID | PK |
| vehicleId | UUID | FK → Vehicle |
| driverId | UUID | FK → User |
| tripId | UUID | FK → TripLog (nullable) |
| qrScanned | boolean | Driver scanned vehicle QR |
| scannedAt | timestamp | |
| tirednessLevel | enum | Alert / Slightly Tired / Tired / Very Tired |
| fitToDrive | boolean | Self-declaration |
| acknowledgement | boolean | Signed acknowledgement |
| flaggedForReview | boolean | If tiredness level is concerning |
| notes | string | |
| createdAt | timestamp | |

> **Privacy note:** No live location tracking. No continuous monitoring. Only voluntary pre-trip self-assessment stored against the trip record.

---

### 11. Notifications

**Notification**
| Property | Type | Notes |
|---|---|---|
| id | UUID | PK |
| recipientId | UUID | FK → User |
| type | enum | ComplianceAlert / BookingConfirmed / AuditDue / IncidentEscalated / FuelAnomaly / FatigueFlag |
| title | string | |
| message | string | |
| relatedEntityType | string | e.g. "Vehicle", "Booking" |
| relatedEntityId | UUID | |
| isRead | boolean | |
| channel | enum | InApp / Email / TeamsWebhook |
| sentAt | timestamp | |
| createdAt | timestamp | |

---

## Aggregate Roots

| Aggregate Root | Contains | Notes |
|---|---|---|
| `Site` | Users, Vehicles (by site) | Scopes all site-level operations |
| `Vehicle` | Bookings, ComplianceRecords, SafetyAudits, FuelReceipts | Central entity — single source of truth |
| `TripLog` | FatigueCheck, FuelReceipt (link), Incidents | Captures one discrete trip lifecycle |
| `User` | FatigueChecks (as driver), Bookings (as driver) | Identity and access scope |
| `SafetyAudit` | SafetyAuditIssues | Audit lifecycle and follow-up |

---

## Relationships Summary

```
Site           1 ──< n    User
Site           1 ──< n    Vehicle
User           1 ──< n    Booking          (as driver)
Vehicle        1 ──< n    Booking
Booking        1 ──  1    TripLog          (optional — trip may not occur)
TripLog        1 ──< n    FuelReceipt      (fuel added during trip)
TripLog        1 ──< n    Incident
TripLog        1 ──  1    FatigueCheck     (pre-trip check)
Vehicle        1 ──< n    ComplianceRecord
Vehicle        1 ──< n    SafetyAudit
SafetyAudit    1 ──< n    SafetyAuditIssue
User           1 ──< n    Notification
```

---

## Value Objects

| Value Object | Used In | Description |
|---|---|---|
| `OdometerReading` | TripLog, FuelReceipt | Integer km + timestamp, validated non-decreasing |
| `DateRange` | Booking | startDateTime + endDateTime, validates start < end |
| `CostCentre` | Booking, TripLog, FuelReceipt | String code validated against allowed list |
| `LicenceDetails` | User | licenceNumber + licenceClass + expiryDate |
| `AuditCheckItem` | SafetyAudit | checklist item with result enum + notes |
| `ContactInfo` | Site, User | email + phone, validated format |

---

## Domain Events

| Event | Trigger | Consumers |
|---|---|---|
| `VehicleBookingCreated` | New booking saved | Notification service, calendar sync |
| `BookingConflictDetected` | Overlap found on save | Booking service (block), Notification |
| `ComplianceRecordExpiring` | Scheduled job (daily) | Notification service, Vehicle status update |
| `ComplianceRecordExpired` | Expiry date passed | Vehicle blocked from booking |
| `TripLogCompleted` | Trip marked complete | Odometer updated on Vehicle, Fuel reconciliation |
| `FuelAnomalyDetected` | Fuel receipt validated | Notification to Admin |
| `SafetyAuditIssueOpened` | Issue created on audit | Notification to assigned User |
| `IncidentReported` | Incident submitted | Notification to Manager, Escalation workflow |
| `FatigueCheckFlagged` | Tiredness level high | Notification to Admin/Manager |
| `OfflineDataSynced` | Device reconnects | Sync service, conflict resolution |

---

## Enumerations Reference

```
VehicleStatus:       Available | Booked | InService | OutOfAction
VehicleType:         Sedan | Suv | Van | Utility | Bus | Truck | Other
FuelType:            Petrol | Diesel | Hybrid | Electric
BookingStatus:       Pending | Approved | Active | Completed | Cancelled
UseType:             Business | Private
TripStatus:          InProgress | Completed | Flagged
ComplianceType:      Registration | Insurance | Service | SafetyInspection
ComplianceStatus:    Current | ExpiringSoon | Expired | Overdue
AuditResult:         Pass | Advisory | Fail
IssueSeverity:       Low | Medium | High | Critical
IssueStatus:         Open | InProgress | Resolved
IncidentType:        Collision | NearMiss | Breakdown | Theft | Other
IncidentSeverity:    Minor | Moderate | Major | Critical
IncidentStatus:      Reported | UnderReview | Resolved | Closed
TirednessLevel:      Alert | SlightlyTired | Tired | VeryTired
NotificationType:    ComplianceAlert | BookingConfirmed | AuditDue | IncidentEscalated | FuelAnomaly | FatigueFlag
NotificationChannel: InApp | Email | TeamsWebhook
UserRole:            Driver | Admin | Manager | SuperAdmin
SiteType:            Office | Clinic | Depot | Other
```

---

## Offline / Sync Considerations

Entities that support offline creation and deferred sync:
- `TripLog` — `createdOffline: boolean`, `syncedAt: timestamp`
- `FatigueCheck` — created on device at trip start
- `SafetyAudit` — completed offline, synced on reconnect
- `Incident` — initial report captured offline, photos queued

Conflict resolution strategy:
- `TripLog` — last-write-wins on sync (driver is source of truth)
- `SafetyAudit` — server rejects duplicate audit for same vehicle + date
- `Odometer` — flag inconsistencies for Admin review, never auto-overwrite

---

## Microsoft 365 Integration Points

| Feature | Integration |
|---|---|
| Authentication | Azure AD / Entra ID SSO |
| Booking notifications | MS Teams webhook / Outlook calendar invite |
| Document storage | SharePoint (compliance PDFs, receipts) |
| User provisioning | Azure AD user sync |
| Reporting export | Excel-compatible CSV / Power BI connector (optional) |
