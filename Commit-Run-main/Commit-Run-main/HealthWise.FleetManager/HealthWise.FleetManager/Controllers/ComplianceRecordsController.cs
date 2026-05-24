using HealthWise.FleetManager.Data;
using HealthWise.FleetManager.Models;
using Microsoft.AspNetCore.Mvc;

namespace HealthWise.FleetManager.Controllers;

[Route("api/compliancerecords")]
public class ComplianceRecordsController(FleetDbContext db) : CrudControllerBase<ComplianceRecord>(db)
{
}

