namespace NutriScan.Api.Models;

public class HistoriqueScan
{
    public int Id { get; set; }

    public int UtilisateurId { get; set; }
    public Utilisateur Utilisateur { get; set; } = null!;

    public int ProduitId { get; set; }
    public Produit Produit { get; set; } = null!;

    public DateTime DateScan { get; set; } = DateTime.UtcNow;
    public int? ScoreCalcule { get; set; }
}
