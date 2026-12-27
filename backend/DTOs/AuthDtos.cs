using System.ComponentModel.DataAnnotations;

namespace NutriScan.Api.DTOs;

public class RegisterRequest
{
    [Required(ErrorMessage = "Le nom est obligatoire.")]
    [MinLength(2, ErrorMessage = "Le nom doit contenir au moins 2 caractères.")]
    [MaxLength(120)]
    public string Nom { get; set; } = string.Empty;

    [Required(ErrorMessage = "L'adresse e-mail est obligatoire.")]
    [EmailAddress(ErrorMessage = "L'adresse e-mail n'est pas valide.")]
    [MaxLength(191)]
    public string Email { get; set; } = string.Empty;

    [Required(ErrorMessage = "Le mot de passe est obligatoire.")]
    [MinLength(8, ErrorMessage = "Le mot de passe doit contenir au moins 8 caractères.")]
    [MaxLength(128)]
    public string MotDePasse { get; set; } = string.Empty;
}

public class LoginRequest
{
    [Required(ErrorMessage = "L'adresse e-mail est obligatoire.")]
    [EmailAddress(ErrorMessage = "L'adresse e-mail n'est pas valide.")]
    public string Email { get; set; } = string.Empty;

    [Required(ErrorMessage = "Le mot de passe est obligatoire.")]
    public string MotDePasse { get; set; } = string.Empty;
}

public class ForgotPasswordRequest
{
    [Required(ErrorMessage = "L'adresse e-mail est obligatoire.")]
    [EmailAddress(ErrorMessage = "L'adresse e-mail n'est pas valide.")]
    public string Email { get; set; } = string.Empty;
}

public class UpdateProfileRequest
{
    [Required(ErrorMessage = "Le nom est obligatoire.")]
    [MinLength(2, ErrorMessage = "Le nom doit contenir au moins 2 caractères.")]
    [MaxLength(120)]
    public string Nom { get; set; } = string.Empty;

    [Required(ErrorMessage = "L'adresse e-mail est obligatoire.")]
    [EmailAddress(ErrorMessage = "L'adresse e-mail n'est pas valide.")]
    [MaxLength(191)]
    public string Email { get; set; } = string.Empty;
}

public class ChangePasswordRequest
{
    [Required(ErrorMessage = "Le mot de passe actuel est obligatoire.")]
    public string MotDePasseActuel { get; set; } = string.Empty;

    [Required(ErrorMessage = "Le nouveau mot de passe est obligatoire.")]
    [MinLength(8, ErrorMessage = "Le nouveau mot de passe doit contenir au moins 8 caractères.")]
    [MaxLength(128)]
    public string NouveauMotDePasse { get; set; } = string.Empty;
}

public record PreferencesDto(
    string Langue,
    List<string> RegimesAlimentaires,
    List<string> AllergenesAEviter,
    List<string> IngredientsAEviter);

public record UserDto(
    int Id,
    string Nom,
    string Email,
    DateTime DateCreation,
    bool EstPremiereConnexion,
    PreferencesDto Preferences);

public record AuthResponse(
    string Token,
    DateTime ExpiresAt,
    UserDto User);

public record AuthResult<T>(
    bool Success,
    int StatusCode,
    string? ErrorMessage,
    T? Data)
{
    public static AuthResult<T> Ok(T data, int statusCode = 200) =>
        new(true, statusCode, null, data);

    public static AuthResult<T> Fail(int statusCode, string message) =>
        new(false, statusCode, message, default);
}
