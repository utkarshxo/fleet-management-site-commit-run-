using HealthWise.FleetManager.Data;
using HealthWise.FleetManager.Models;
using Microsoft.AspNetCore.Mvc;

namespace HealthWise.FleetManager.Controllers;

[Route("api/users")]
public class UsersController(FleetDbContext db) : CrudControllerBase<FleetUser>(db)
{
}

