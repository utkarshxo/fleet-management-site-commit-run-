using HealthWise.FleetManager.Data;
using HealthWise.FleetManager.Models;
using Microsoft.AspNetCore.Mvc;

namespace HealthWise.FleetManager.Controllers;

[Route("api/sites")]
public class SitesController(FleetDbContext db) : CrudControllerBase<Site>(db)
{
}

