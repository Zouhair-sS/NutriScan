using System.ComponentModel.DataAnnotations;

namespace NutriScan.Api.Models;

public class AnalyseNutritionnelle
{
    public int Id { get; set; }

    public int ProduitId { get; set; }
    public Produit Produit { get; set; } = null!;

    // 0-100 deterministic score; null when too much essential data is missing to compute reliably.
    public int? Score { get; set; }

    // e.g. "bon", "moyen", "a_limiter", "indisponible"
    [Required, MaxLength(32)]
    public string CategorieQualite { get; set; } = "indisponible";

    public bool FiabiliteReduite { get; set; }

    public List<string> PointsPositifs { get; set; } = new();
    public List<string> PointsVigilance { get; set; } = new();
    public List<string> AlertesAllergenes { get; set; } = new();

    public bool? EstCompatibleRegime { get; set; }
    public DateTime DateCalcul { get; set; } = DateTime.UtcNow;
}
