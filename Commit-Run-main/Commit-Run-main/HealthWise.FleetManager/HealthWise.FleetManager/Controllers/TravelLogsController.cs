using HealthWise.FleetManager.Data;
using HealthWise.FleetManager.Models;
using Microsoft.AspNetCore.Mvc;

namespace HealthWise.FleetManager.Controllers;

[Route("api/triplogs")]
public class TripLogsController(FleetDbContext db) : CrudControllerBase<TripLog>(db)
{
}

[Route("api/travellogs")]
public class TravelLogsController(FleetDbContext db) : CrudControllerBase<TripLog>(db)
{
}
