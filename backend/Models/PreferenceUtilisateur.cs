using System.ComponentModel.DataAnnotations;

namespace NutriScan.Api.Models;

public class PreferenceUtilisateur
{
    public int Id { get; set; }

    public int UtilisateurId { get; set; }
    public Utilisateur Utilisateur { get; set; } = null!;

    // Supported values: "fr", "en", "ar"
    [Required, MaxLength(5)]
    public string Langue { get; set; } = "fr";

    public List<string> RegimesAlimentaires { get; set; } = new();
    public List<string> AllergenesAEviter { get; set; } = new();
    public List<string> IngredientsAEviter { get; set; } = new();
}
