using HealthWise.FleetManager.Data;
using HealthWise.FleetManager.Models;
using Microsoft.AspNetCore.Mvc;

namespace HealthWise.FleetManager.Controllers;

[Route("api/fuelreceipts")]
public class FuelReceiptsController(FleetDbContext db) : CrudControllerBase<FuelReceipt>(db)
{
}

