using HealthWise.FleetManager.Data;
using HealthWise.FleetManager.Models;
using Microsoft.AspNetCore.Mvc;

namespace HealthWise.FleetManager.Controllers;

[Route("api/safetyaudits")]
public class SafetyAuditsController(FleetDbContext db) : CrudControllerBase<SafetyAudit>(db)
{
}

