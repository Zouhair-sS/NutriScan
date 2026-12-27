using Microsoft.AspNetCore.Mvc;
using NutriScan.Api.Data;

namespace NutriScan.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class HealthController : ControllerBase
{
    private readonly AppDbContext _db;
    private readonly IConfiguration _config;

    public HealthController(AppDbContext db, IConfiguration config)
    {
        _db = db;
        _config = config;
    }

    [HttpGet]
    public async Task<IActionResult> Get(CancellationToken ct)
    {
        var hasConnectionString = !string.IsNullOrWhiteSpace(_config.GetConnectionString("DefaultConnection"));
        string databaseStatus;

        if (!hasConnectionString)
        {
            databaseStatus = "not_configured";
        }
        else
        {
            try
            {
                databaseStatus = await _db.Database.CanConnectAsync(ct) ? "connected" : "unreachable";
            }
            catch
            {
                databaseStatus = "unreachable";
            }
        }

        return Ok(new
        {
            status = "ok",
            service = "NutriScan.Api",
            database = databaseStatus,
            timestamp = DateTime.UtcNow
        });
    }
}
