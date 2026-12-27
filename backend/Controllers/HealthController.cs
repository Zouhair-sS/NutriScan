using Microsoft.AspNetCore.Mvc;

namespace NutriScan.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class HealthController : ControllerBase
{
    [HttpGet]
    public IActionResult Get()
    {
        return Ok(new
        {
            status = "ok",
            service = "NutriScan.Api",
            timestamp = DateTime.UtcNow
        });
    }
}
