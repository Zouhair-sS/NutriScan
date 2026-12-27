using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using NutriScan.Api.Data;
using NutriScan.Api.DTOs;
using NutriScan.Api.Models;

namespace NutriScan.Api.Services;

public interface IServiceAuthentification
{
    Task<AuthResult<AuthResponse>> RegisterAsync(RegisterRequest request, CancellationToken ct = default);
    Task<AuthResult<AuthResponse>> LoginAsync(LoginRequest request, CancellationToken ct = default);
    Task<AuthResult<UserDto>> GetUserAsync(int userId, CancellationToken ct = default);
    Task<AuthResult<UserDto>> UpdateProfileAsync(int userId, UpdateProfileRequest request, CancellationToken ct = default);
    Task<AuthResult<object>> ChangePasswordAsync(int userId, ChangePasswordRequest request, CancellationToken ct = default);
    Task<AuthResult<object>> DeleteAccountAsync(int userId, CancellationToken ct = default);
}

public class ServiceAuthentification : IServiceAuthentification
{
    private readonly AppDbContext _db;
    private readonly IConfiguration _config;
    private readonly PasswordHasher<Utilisateur> _passwordHasher = new();

    public ServiceAuthentification(AppDbContext db, IConfiguration config)
    {
        _db = db;
        _config = config;
    }

    public async Task<AuthResult<AuthResponse>> RegisterAsync(RegisterRequest request, CancellationToken ct = default)
    {
        var email = NormalizeEmail(request.Email);
        var nom = request.Nom.Trim();

        var exists = await _db.Utilisateurs.AnyAsync(u => u.Email == email, ct);
        if (exists)
        {
            return AuthResult<AuthResponse>.Fail(409, "Cette adresse e-mail est déjà utilisée. Veuillez vous connecter.");
        }

        var user = new Utilisateur
        {
            Nom = nom,
            Email = email,
            DateCreation = DateTime.UtcNow,
            EstPremiereConnexion = true,
            Preferences = new PreferenceUtilisateur
            {
                Langue = "fr"
            }
        };
        user.MotDePasseHash = _passwordHasher.HashPassword(user, request.MotDePasse);

        _db.Utilisateurs.Add(user);
        await _db.SaveChangesAsync(ct);

        var (token, expiresAt) = GenerateJwtToken(user);
        return AuthResult<AuthResponse>.Ok(new AuthResponse(token, expiresAt, MapUser(user)), 201);
    }

    public async Task<AuthResult<AuthResponse>> LoginAsync(LoginRequest request, CancellationToken ct = default)
    {
        var email = NormalizeEmail(request.Email);

        var user = await _db.Utilisateurs
            .Include(u => u.Preferences)
            .FirstOrDefaultAsync(u => u.Email == email, ct);

        if (user is null)
        {
            return AuthResult<AuthResponse>.Fail(401, "E-mail ou mot de passe incorrect.");
        }

        var verification = _passwordHasher.VerifyHashedPassword(user, user.MotDePasseHash, request.MotDePasse);
        if (verification == PasswordVerificationResult.Failed)
        {
            return AuthResult<AuthResponse>.Fail(401, "E-mail ou mot de passe incorrect.");
        }

        if (verification == PasswordVerificationResult.SuccessRehashNeeded)
        {
            user.MotDePasseHash = _passwordHasher.HashPassword(user, request.MotDePasse);
            await _db.SaveChangesAsync(ct);
        }

        var (token, expiresAt) = GenerateJwtToken(user);
        return AuthResult<AuthResponse>.Ok(new AuthResponse(token, expiresAt, MapUser(user)));
    }

    public async Task<AuthResult<UserDto>> GetUserAsync(int userId, CancellationToken ct = default)
    {
        var user = await _db.Utilisateurs
            .AsNoTracking()
            .Include(u => u.Preferences)
            .FirstOrDefaultAsync(u => u.Id == userId, ct);

        if (user is null)
        {
            return AuthResult<UserDto>.Fail(404, "Compte introuvable.");
        }

        return AuthResult<UserDto>.Ok(MapUser(user));
    }

    public async Task<AuthResult<UserDto>> UpdateProfileAsync(int userId, UpdateProfileRequest request, CancellationToken ct = default)
    {
        var user = await _db.Utilisateurs
            .Include(u => u.Preferences)
            .FirstOrDefaultAsync(u => u.Id == userId, ct);

        if (user is null)
        {
            return AuthResult<UserDto>.Fail(404, "Compte introuvable.");
        }

        var newEmail = NormalizeEmail(request.Email);
        if (!string.Equals(user.Email, newEmail, StringComparison.Ordinal))
        {
            var emailTaken = await _db.Utilisateurs.AnyAsync(u => u.Email == newEmail && u.Id != userId, ct);
            if (emailTaken)
            {
                return AuthResult<UserDto>.Fail(409, "Cette adresse e-mail est déjà utilisée par un autre compte.");
            }
            user.Email = newEmail;
        }

        user.Nom = request.Nom.Trim();
        await _db.SaveChangesAsync(ct);

        return AuthResult<UserDto>.Ok(MapUser(user));
    }

    public async Task<AuthResult<object>> ChangePasswordAsync(int userId, ChangePasswordRequest request, CancellationToken ct = default)
    {
        var user = await _db.Utilisateurs.FirstOrDefaultAsync(u => u.Id == userId, ct);
        if (user is null)
        {
            return AuthResult<object>.Fail(404, "Compte introuvable.");
        }

        var verification = _passwordHasher.VerifyHashedPassword(user, user.MotDePasseHash, request.MotDePasseActuel);
        if (verification == PasswordVerificationResult.Failed)
        {
            return AuthResult<object>.Fail(400, "Le mot de passe actuel est incorrect.");
        }

        user.MotDePasseHash = _passwordHasher.HashPassword(user, request.NouveauMotDePasse);
        await _db.SaveChangesAsync(ct);

        return AuthResult<object>.Ok(new { message = "Mot de passe mis à jour avec succès." });
    }

    public async Task<AuthResult<object>> DeleteAccountAsync(int userId, CancellationToken ct = default)
    {
        var user = await _db.Utilisateurs.FirstOrDefaultAsync(u => u.Id == userId, ct);
        if (user is null)
        {
            return AuthResult<object>.Fail(404, "Compte introuvable.");
        }

        _db.Utilisateurs.Remove(user);
        await _db.SaveChangesAsync(ct);

        return AuthResult<object>.Ok(new { message = "Compte supprimé avec succès." });
    }

    private (string Token, DateTime ExpiresAt) GenerateJwtToken(Utilisateur user)
    {
        var jwtKey = _config["Jwt:Key"];
        if (string.IsNullOrWhiteSpace(jwtKey) || jwtKey.Length < 32)
        {
            throw new InvalidOperationException("Jwt:Key is missing or too short. Configure it using dotnet user-secrets.");
        }

        var issuer = _config["Jwt:Issuer"] ?? "NutriScan.Api";
        var audience = _config["Jwt:Audience"] ?? "NutriScan.Mobile";
        var expiryMinutes = _config.GetValue<int?>("Jwt:ExpiryMinutes") ?? 1440;
        var expiresAt = DateTime.UtcNow.AddMinutes(expiryMinutes);

        var claims = new[]
        {
            new Claim(JwtRegisteredClaimNames.Sub, user.Id.ToString()),
            new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
            new Claim(JwtRegisteredClaimNames.Email, user.Email),
            new Claim(JwtRegisteredClaimNames.Name, user.Nom),
            new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString())
        };

        var securityKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey));
        var credentials = new SigningCredentials(securityKey, SecurityAlgorithms.HmacSha256);

        var token = new JwtSecurityToken(
            issuer: issuer,
            audience: audience,
            claims: claims,
            expires: expiresAt,
            signingCredentials: credentials);

        return (new JwtSecurityTokenHandler().WriteToken(token), expiresAt);
    }

    private static string NormalizeEmail(string email) => email.Trim().ToLowerInvariant();

    private static UserDto MapUser(Utilisateur user)
    {
        var prefs = user.Preferences;
        return new UserDto(
            user.Id,
            user.Nom,
            user.Email,
            user.DateCreation,
            user.EstPremiereConnexion,
            new PreferencesDto(
                prefs?.Langue ?? "fr",
                prefs?.RegimesAlimentaires ?? new List<string>(),
                prefs?.AllergenesAEviter ?? new List<string>(),
                prefs?.IngredientsAEviter ?? new List<string>()));
    }
}
