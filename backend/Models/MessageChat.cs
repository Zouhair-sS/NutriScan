using System.ComponentModel.DataAnnotations;

namespace NutriScan.Api.Models;

public class MessageChat
{
    public int Id { get; set; }

    public int SessionId { get; set; }
    public SessionChat Session { get; set; } = null!;

    // "user" or "ia"
    [Required, MaxLength(10)]
    public string Expediteur { get; set; } = "user";

    [Required]
    public string Contenu { get; set; } = string.Empty;

    public DateTime Horodatage { get; set; } = DateTime.UtcNow;
}
