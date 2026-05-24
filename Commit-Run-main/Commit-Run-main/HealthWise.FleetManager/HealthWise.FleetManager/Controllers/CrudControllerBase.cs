using HealthWise.FleetManager.Data;
using HealthWise.FleetManager.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace HealthWise.FleetManager.Controllers;

[ApiController]
public abstract class CrudControllerBase<TEntity>(FleetDbContext db) : ControllerBase where TEntity : class, IEntity
{
    protected readonly FleetDbContext Db = db;

    [HttpGet]
    public virtual async Task<IActionResult> GetAll() =>
        Ok(await Db.Set<TEntity>().ToListAsync());

    [HttpGet("{id:guid}")]
    public virtual async Task<IActionResult> GetById(Guid id)
    {
        var item = await Db.Set<TEntity>().FindAsync(id);
        return item is null ? NotFound() : Ok(item);
    }

    [HttpPost]
    public virtual async Task<IActionResult> Create(TEntity input)
    {
        if (input.Id == Guid.Empty)
        {
            input.Id = Guid.NewGuid();
        }

        Db.Set<TEntity>().Add(input);
        await Db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = input.Id }, input);
    }

    [HttpPut("{id:guid}")]
    public virtual async Task<IActionResult> Update(Guid id, TEntity input)
    {
        var existing = await Db.Set<TEntity>().FindAsync(id);
        if (existing is null)
        {
            return NotFound();
        }

        input.Id = id;
        Db.Entry(existing).CurrentValues.SetValues(input);
        await Db.SaveChangesAsync();
        return Ok(existing);
    }

    [HttpDelete("{id:guid}")]
    public virtual async Task<IActionResult> Delete(Guid id)
    {
        var existing = await Db.Set<TEntity>().FindAsync(id);
        if (existing is null)
        {
            return NotFound();
        }

        Db.Set<TEntity>().Remove(existing);
        await Db.SaveChangesAsync();
        return NoContent();
    }
}

