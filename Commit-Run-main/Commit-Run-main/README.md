# HealthWISE Fleet Manager

## About HealthWISE

HealthWISE is a not-for-profit community health organisation supporting people and communities across regional NSW and South-East Queensland. Our teams work across multiple offices and travel frequently to deliver services, which means fleet vehicles need to be easy to book, safe to use, and simple to manage—without adding unnecessary administrative burden.

## The Challenge

HealthWISE currently manages fleet vehicle bookings, usage records, compliance checks and fuel reconciliation across a mix of shared calendars, spreadsheets, paper forms, emails and a separate vehicle database. These processes work, but they are clumsy, fragmented, manual and difficult to report on.

### Pain Points

- Vehicle information is spread across shared calendars, spreadsheets, emails and a separate database.
- Staff do not always have a clear, trusted view of which vehicles are available, booked, returned or ready to use.
- Booking issues can occur, including double bookings, vehicles being used without a booking, and limited visibility across sites.
- Trip records are paper-based, hard to search and difficult to report on.
- Fuel receipt reconciliation is manual and time-consuming, with receipts needing to be matched to vehicles, trips and cost centres.
- Compliance tasks such as registration, insurance, servicing, safety audits and incident records are managed across separate processes.

### What Success Looks Like

A better approach would help HealthWISE:

- Make vehicle availability and booking status clear across all offices, reducing double bookings and uncertainty.
- Capture trip records consistently (driver, destination, purpose, odometer readings, and business/private use) and make them easy to search and report on.
- Improve fuel receipt capture and reconciliation, including linking receipts to vehicles, trips and cost centres.
- Provide clearer visibility of compliance (registration, insurance, servicing, and monthly safety checks).
- Reduce administrative effort and support safer travel decisions without inappropriate tracking or privacy impacts.

### Current Processes

**Fleet Register** — HealthWISE maintains a central spreadsheet register of vehicles (location and allocation), supported by NRMA roadside assistance and HealthWISE insurance arrangements.

**Booking System** — Bookings are managed via shared public folder calendars in Outlook (one calendar per vehicle), which can make cross-site visibility and conflict avoidance difficult.

**Vehicle Use and Logbooks** — Every trip must be logged (driver, destination, purpose, start/end odometer) and classified as business or private use (including home-to-work travel where relevant). Logbooks are paper-based in each vehicle; when a sheet is full, it is provided to Administration for scanning and filing.

**Fuel Receipts** — Fuel cards are allocated per vehicle via a Motorpass account. Receipts are provided to Administration and manually matched to vehicle use and account records for reconciliation and reporting.

**Registration, Insurance and Servicing** — Vehicles must be registered and insured before use. Upcoming renewals are reviewed each month and completed before the due date. Servicing requirements also need to be monitored so vehicles remain safe and roadworthy.

**Monthly Safety Audits** — Vehicles are checked monthly against a standard safety checklist, with issues recorded and followed up.

**Fatigue Management** — Each vehicle includes a QR code linking to the "Test Your Tired Self" fatigue self-check. This supports safe decision-making before driving and is checked during audits.

**Crash and Incident Response** — If a crash or incident occurs, staff make the scene safe (where possible) and follow HealthWISE incident reporting procedures promptly.

### Constraints and Considerations

- Cost-effective, low overhead to support, and simple for staff with varying digital confidence.
- Protects staff and organisational data (privacy-conscious; no inappropriate tracking).
- Works across regional sites, including periods of low connectivity, and does not rely solely on personal devices.
- Ideally integrates with Microsoft 365/Azure and existing staff sign-in processes.
- Supports financial reporting across multiple programs, cost centres and cost allocation.

---

## Our Solution

### Core Concept: Central Fleet Management Platform

### 📦 Minimum Viable Product (MVP)
Build a centralised web + mobile system with:

#### Key modules

##### Vehicle Registry
- Vehicle registration, insurance, servicing schedules
- Fuel type, capacity, location
- Availability status (real-time)

##### Booking Engine
- Calendar-style UI (like Outlook)
- Quick booking (“first available vehicle nearby”)
- Usage purpose tagging

##### Check-in / Check-out workflow
- Digital handover
  - Pre-trip condition check (wellbeing + safety)
  - Post-trip reporting (damage, fuel level)
- Automatic timestamp + audit logging

##### Usage Tracking
- Who drove what, when, and why
- Integration or manual entry for odometer readings

## 🧩 Smart Features That Differentiate Your System

### 🚗 A. “Availability Intelligence”
Instead of just showing a calendar:

Suggest:
- Closest vehicle
- Least-used vehicle (for even wear)
- Vehicles due for service (avoid booking)

Flag:
- Overdue servicing
- Rego/insurance expiry risks

✅ Aligns with:
- Less time managing logistics
- Real-time visibility

### 🔄 B. Office 365 Integration (High Impact)
Since they already use it:

Outlook Calendar Sync
- Bookings auto-create calendar events
- Avoid double booking

Azure AD SSO
- No new login
- Role-based access (admin vs staff)

Power Platform
- Power Apps for mobile UI
- Power Automate for:
  - Renewal reminders
  - Incident notifications

✅ Reduces adoption friction massively

### 🌐 C. Low Connectivity Mode
Critical for field staff:
- Offline-first mobile app
  - Cache bookings
  - Allow check-in/out offline
  - Sync when back online
- Local storage + conflict resolution

✅ Huge differentiator for regional healthcare

### ⛑️ D. Safety & Well-being Layer
Align with the wellbeing checks requirement:

Pre-trip:
- Fatigue declaration
- Fitness to drive

During trip:
- Optional check-in reminders (for long drives)

Emergency mode:
- “I’m not safe” button
- Sends last known location

✅ Adds compliance + duty-of-care value

### 🔧 E. Maintenance Automation
Move from reactive → proactive:

Track:
- Service intervals
- Fuel usage trends
- Frequent faults

Predict:
- Upcoming servicing windows
- High-risk vehicles

Auto workflows:
- Lock vehicle if unsafe
- Notify fleet admin

### ⛽ F. Fuel Tracking
Options by sophistication:

Basic:
- Manual entry (fuel + receipts upload)

Advanced:
- Integration with fuel cards (if used)

Smart:
- Detect anomalies:
  - Unusual fuel consumption
  - Missing logs

### 🌪️ G. Natural Disaster Readiness
Very compelling for healthcare orgs:

Map view:
- Where vehicles are
- Which are available

Emergency mode:
- Override bookings
- Allocate vehicles quickly

Priority tagging:
- Critical vs standard staff

### 🔍 H. Full Audit & Compliance Layer
Complete history:
- Bookings
- Condition reports
- Drivers

Exportable reports:
- For audits
- Insurance claims

Tamper-resistant logs

✅ Huge value for governance

## 🧱 Architecture Idea

### 💻 Frontend
- Web app (React)
- Mobile app (React Native or Power Apps)

### ☁️ Backend
Azure-based (fits requirement):
- Azure App Service / Functions
- Azure SQL or Cosmos DB

### 🔐 Compliance
Australian data residency:
- Azure Australia regions

## 🔌 Integration Opportunities
- Office 365 (must-have)
- HR system → driver eligibility
- Finance system → cost allocation
- Fleet vendors → servicing data

## ⚡ "Next-Level" Ideas (If You Want to Impress)

### 📍 GPS / Telematics Integration
- Real-time location
- Automatic trip logging
- Driving behaviour insights

### 🤖 AI Assistant
- “Find me a car near Dubbo tomorrow morning”
- “Which vehicles are underutilised?”

### 📊 Fleet Optimisation Insights
- Do we have too many vehicles?
- Which sites need more?

## 🧪 Suggested Phased Delivery

Phase 1 (MVP)
- Booking system
- Vehicle registry
- Basic check-in/out

Phase 2
- Office 365 integration
- Maintenance & renewal tracking
- Reporting

Phase 3
- Offline support
- Safety features
- Map view

Phase 4
- Telematics + AI insights

## 🎯 Key Design Principles
- Fast booking (total time including network latency and system processing: <10 seconds under normal connectivity)
- Mobile-first
- Minimal data entry
- Clear status visibility
- Fail-safe (works offline)

## 💡 Simple Concept Pitch
“A centralised fleet management platform integrated with Office 365 that provides real-time visibility, smart booking, automated compliance tracking, and offline capability—so HealthWISE staff spend less time coordinating vehicles and more time delivering care.”
