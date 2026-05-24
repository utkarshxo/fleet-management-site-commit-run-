using HealthWise.FleetManager.Data;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.HttpOverrides;
using Microsoft.Data.Sqlite;
using System.Text.Json.Serialization;
using HealthWise.FleetManager;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddOpenApi();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services
    .AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.ReferenceHandler = ReferenceHandler.IgnoreCycles;
    });
builder.Services.AddCors(options =>
{
    options.AddPolicy("FrontendDev", policy =>
    {
        policy
            .AllowAnyHeader()
            .AllowAnyMethod()
            .SetIsOriginAllowed(origin =>
            {
                if (!Uri.TryCreate(origin, UriKind.Absolute, out var uri))
                {
                    return false;
                }

                return uri.Host.Equals("localhost", StringComparison.OrdinalIgnoreCase);
            });
    });
});
builder.Services.Configure<ForwardedHeadersOptions>(options =>
{
    options.ForwardedHeaders = ForwardedHeaders.XForwardedFor | ForwardedHeaders.XForwardedProto;
    options.KnownIPNetworks.Clear();
    options.KnownProxies.Clear();
});

var defaultConnectionString = builder.Configuration.GetConnectionString("DefaultConnection");
if (string.IsNullOrWhiteSpace(defaultConnectionString))
{
    defaultConnectionString = "Data Source=fleet.db";
}

if (!builder.Environment.IsDevelopment())
{
    var sqliteBuilder = new SqliteConnectionStringBuilder(defaultConnectionString);
    if (!string.IsNullOrWhiteSpace(sqliteBuilder.DataSource) && !Path.IsPathRooted(sqliteBuilder.DataSource))
    {
        var homeDirectory = Environment.GetEnvironmentVariable("HOME");
        if (!string.IsNullOrWhiteSpace(homeDirectory))
        {
            var dataDirectory = Path.Combine(homeDirectory, "data");
            Directory.CreateDirectory(dataDirectory);
            var databaseFileName = Path.GetFileName(sqliteBuilder.DataSource);
            if (string.IsNullOrWhiteSpace(databaseFileName))
            {
                databaseFileName = "fleet.db";
            }

            sqliteBuilder.DataSource = Path.Combine(dataDirectory, databaseFileName);
            defaultConnectionString = sqliteBuilder.ToString();
        }
    }
}

builder.Services.AddDbContext<FleetDbContext>(options =>
    options.UseSqlite(defaultConnectionString));

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<FleetDbContext>();
    db.Database.Migrate();
    SeedData.SeedDomainData(db);
}

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseForwardedHeaders();
app.UseHttpsRedirection();
app.UseDefaultFiles();
app.UseStaticFiles();
app.UseCors("FrontendDev");
app.MapControllers();
app.MapFallbackToFile("index.html");

app.Run();
