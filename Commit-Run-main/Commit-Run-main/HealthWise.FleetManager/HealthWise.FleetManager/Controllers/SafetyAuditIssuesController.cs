using HealthWise.FleetManager.Data;
using HealthWise.FleetManager.Models;
using Microsoft.AspNetCore.Mvc;

namespace HealthWise.FleetManager.Controllers;

[Route("api/safetyauditissues")]
public class SafetyAuditIssuesController(FleetDbContext db) : CrudControllerBase<SafetyAuditIssue>(db)
{
}

