using HealthWise.FleetManager.Data;
using HealthWise.FleetManager.Models;
using Microsoft.AspNetCore.Mvc;

namespace HealthWise.FleetManager.Controllers;

[Route("api/notifications")]
public class NotificationsController(FleetDbContext db) : CrudControllerBase<Notification>(db)
{
}

