using HealthWise.FleetManager.Data;
using HealthWise.FleetManager.Models;
using Microsoft.AspNetCore.Mvc;

namespace HealthWise.FleetManager.Controllers;

[Route("api/vehicles")]
public class VehiclesController(FleetDbContext db) : CrudControllerBase<Vehicle>(db)
{
}
