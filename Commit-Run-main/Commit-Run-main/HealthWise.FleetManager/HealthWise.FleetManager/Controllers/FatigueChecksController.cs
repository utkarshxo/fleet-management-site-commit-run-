using HealthWise.FleetManager.Data;
using HealthWise.FleetManager.Models;
using Microsoft.AspNetCore.Mvc;

namespace HealthWise.FleetManager.Controllers;

[Route("api/fatiguechecks")]
public class FatigueChecksController(FleetDbContext db) : CrudControllerBase<FatigueCheck>(db)
{
}

