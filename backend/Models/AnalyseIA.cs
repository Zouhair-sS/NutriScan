using System.ComponentModel.DataAnnotations;

namespace NutriScan.Api.Models;

public class AnalyseIA
{
    public int Id { get; set; }

    public int ProduitId { get; set; }
    public Produit Produit { get; set; } = null!;

    // Optional scope so cached analyses match a user's language and preferences without leaking them.
    public int? UtilisateurId { get; set; }
    public Utilisateur? Utilisateur { get; set; }

    [Required, MaxLength(5)]
    public string Langue { get; set; } = "fr";

    [MaxLength(64)]
    public string? PrefsHash { get; set; }

    [Required]
    public string EvaluationGenerale { get; set; } = string.Empty;

    public List<string> AspectsPositifs { get; set; } = new();
    public List<string> PointsAttention { get; set; } = new();
    public List<string> ExplicationsIngredients { get; set; } = new();

    public string? CompatibiliteRegime { get; set; }
    public string? Recommandation { get; set; }
    public DateTime DateGeneration { get; set; } = DateTime.UtcNow;
}
