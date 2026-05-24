using HealthWise.FleetManager.Data;
using HealthWise.FleetManager.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace HealthWise.FleetManager.Controllers;

[Route("api/bookings")]
public class BookingsController(FleetDbContext db) : CrudControllerBase<Booking>(db)
{
    [HttpGet("available-vehicles")]
    public async Task<IActionResult> GetAvailableVehicles(
        [FromQuery] Guid siteId,
        [FromQuery] VehicleType? vehicleType,
        [FromQuery] DateTime startDateTime,
        [FromQuery] DateTime endDateTime)
    {
        if (startDateTime >= endDateTime)
            return BadRequest("startDateTime must be earlier than endDateTime.");

        var unavailableStatuses = new[] { VehicleStatus.InService, VehicleStatus.OutOfAction };
        var activeBookingStatuses = new[] { BookingStatus.Pending, BookingStatus.Approved, BookingStatus.Active };

        var availableVehicles = await Db.Vehicles
            .Where(v =>
                v.IsActive &&
                v.SiteId == siteId &&
                (vehicleType == null || vehicleType < 0 || v.VehicleType == vehicleType) &&
                v.Status != VehicleStatus.InService &&
                v.Status != VehicleStatus.OutOfAction)
            .Include(v => v.Site)
            .Include(v => v.Bookings)
            .ToListAsync();

        // Filter in-memory to check for overlapping bookings
        var filtered = availableVehicles
            .Where(v => !v.Bookings.Any(b =>
                (b.Status == BookingStatus.Pending || b.Status == BookingStatus.Approved || b.Status == BookingStatus.Active) &&
                b.StartDateTime < endDateTime &&
                b.EndDateTime > startDateTime))
            .OrderBy(v => v.Make)
            .ThenBy(v => v.Model)
            .ToList();

        return Ok(filtered);
    }
}
