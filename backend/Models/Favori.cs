namespace NutriScan.Api.Models;

public class Favori
{
    public int Id { get; set; }

    public int UtilisateurId { get; set; }
    public Utilisateur Utilisateur { get; set; } = null!;

    public int ProduitId { get; set; }
    public Produit Produit { get; set; } = null!;

    public DateTime DateAjout { get; set; } = DateTime.UtcNow;
}
