using System.ComponentModel.DataAnnotations;

namespace NutriScan.Api.Models;

public class SessionChat
{
    public int Id { get; set; }

    public int UtilisateurId { get; set; }
    public Utilisateur Utilisateur { get; set; } = null!;

    // Optional product context for product-specific questions.
    public int? ProduitId { get; set; }
    public Produit? Produit { get; set; }

    [Required, MaxLength(160)]
    public string Titre { get; set; } = "Nouvelle conversation";

    public DateTime DateCreation { get; set; } = DateTime.UtcNow;

    public ICollection<MessageChat> Messages { get; set; } = new List<MessageChat>();
}
