using System.ComponentModel.DataAnnotations;

namespace NutriScan.Api.Models;

public class Utilisateur
{
    public int Id { get; set; }

    [Required, MaxLength(120)]
    public string Nom { get; set; } = string.Empty;

    [Required, MaxLength(191)]
    public string Email { get; set; } = string.Empty;

    [Required, MaxLength(255)]
    public string MotDePasseHash { get; set; } = string.Empty;

    public DateTime DateCreation { get; set; } = DateTime.UtcNow;

    public bool EstPremiereConnexion { get; set; } = true;

    public PreferenceUtilisateur? Preferences { get; set; }
    public ICollection<HistoriqueScan> HistoriqueScans { get; set; } = new List<HistoriqueScan>();
    public ICollection<Favori> Favoris { get; set; } = new List<Favori>();
    public ICollection<SessionChat> SessionsChat { get; set; } = new List<SessionChat>();
}
