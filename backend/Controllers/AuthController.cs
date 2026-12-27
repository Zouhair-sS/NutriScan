using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using NutriScan.Api.DTOs;
using NutriScan.Api.Services;

namespace NutriScan.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IServiceAuthentification _authService;

    public AuthController(IServiceAuthentification authService)
    {
        _authService = authService;
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register([FromBody] RegisterRequest request, CancellationToken ct)
    {
        var result = await _authService.RegisterAsync(request, ct);
        return ToActionResult(result);
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginRequest request, CancellationToken ct)
    {
        var result = await _authService.LoginAsync(request, ct);
        return ToActionResult(result);
    }

    [HttpPost("forgot-password")]
    public IActionResult ForgotPassword([FromBody] ForgotPasswordRequest request)
    {
        // Note (v1): real email delivery requires an SMTP provider.
        // We always return the same neutral message so accounts cannot be enumerated.
        return Ok(new
        {
            message = "Si un compte correspond à cette adresse e-mail, des instructions de réinitialisation ont été envoyées."
        });
    }

    [Authorize]
    [HttpGet("me")]
    public async Task<IActionResult> Me(CancellationToken ct)
    {
        var userId = GetCurrentUserId();
        if (userId is null) return Unauthorized(new { message = "Session invalide ou expirée." });

        var result = await _authService.GetUserAsync(userId.Value, ct);
        return ToActionResult(result);
    }

    [Authorize]
    [HttpPut("profile")]
    public async Task<IActionResult> UpdateProfile([FromBody] UpdateProfileRequest request, CancellationToken ct)
    {
        var userId = GetCurrentUserId();
        if (userId is null) return Unauthorized(new { message = "Session invalide ou expirée." });

        var result = await _authService.UpdateProfileAsync(userId.Value, request, ct);
        return ToActionResult(result);
    }

    [Authorize]
    [HttpPut("password")]
    public async Task<IActionResult> ChangePassword([FromBody] ChangePasswordRequest request, CancellationToken ct)
    {
        var userId = GetCurrentUserId();
        if (userId is null) return Unauthorized(new { message = "Session invalide ou expirée." });

        var result = await _authService.ChangePasswordAsync(userId.Value, request, ct);
        return ToActionResult(result);
    }

    [Authorize]
    [HttpDelete("account")]
    public async Task<IActionResult> DeleteAccount(CancellationToken ct)
    {
        var userId = GetCurrentUserId();
        if (userId is null) return Unauthorized(new { message = "Session invalide ou expirée." });

        var result = await _authService.DeleteAccountAsync(userId.Value, ct);
        return ToActionResult(result);
    }

    private int? GetCurrentUserId()
    {
        var raw = User.FindFirstValue(ClaimTypes.NameIdentifier)
            ?? User.FindFirstValue(JwtRegisteredClaimNames.Sub);

        return int.TryParse(raw, out var id) ? id : null;
    }

    private IActionResult ToActionResult<T>(AuthResult<T> result)
    {
        if (result.Success)
        {
            return StatusCode(result.StatusCode, result.Data);
        }

        return StatusCode(result.StatusCode, new { message = result.ErrorMessage });
    }
}
