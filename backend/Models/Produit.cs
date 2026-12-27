using System.ComponentModel.DataAnnotations;

namespace NutriScan.Api.Models;

public class Produit
{
    public int Id { get; set; }

    [Required, MaxLength(64)]
    public string CodeBarres { get; set; } = string.Empty;

    [Required, MaxLength(255)]
    public string Nom { get; set; } = string.Empty;

    [MaxLength(180)]
    public string? Marque { get; set; }

    [MaxLength(180)]
    public string? Categorie { get; set; }

    [MaxLength(500)]
    public string? ImageUrl { get; set; }

    public List<string> Labels { get; set; } = new();
    public List<string> Ingredients { get; set; } = new();
    public List<string> Additifs { get; set; } = new();
    public List<string> Allergenes { get; set; } = new();

    public bool DonneesCompletes { get; set; }
    public DateTime DateMiseAJour { get; set; } = DateTime.UtcNow;

    public ValeursNutritionnelles? ValeursNutritionnelles { get; set; }
    public AnalyseNutritionnelle? AnalyseNutritionnelle { get; set; }
    public ICollection<AnalyseIA> AnalysesIA { get; set; } = new List<AnalyseIA>();
    public ICollection<HistoriqueScan> HistoriqueScans { get; set; } = new List<HistoriqueScan>();
    public ICollection<Favori> Favoris { get; set; } = new List<Favori>();
    public ICollection<SessionChat> SessionsChat { get; set; } = new List<SessionChat>();
}
