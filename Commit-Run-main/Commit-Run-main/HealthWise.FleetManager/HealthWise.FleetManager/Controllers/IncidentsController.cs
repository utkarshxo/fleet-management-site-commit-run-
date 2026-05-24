using HealthWise.FleetManager.Data;
using HealthWise.FleetManager.Models;
using Microsoft.AspNetCore.Mvc;

namespace HealthWise.FleetManager.Controllers;

[Route("api/incidents")]
public class IncidentsController(FleetDbContext db) : CrudControllerBase<Incident>(db)
{
}

