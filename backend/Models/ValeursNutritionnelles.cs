using System.ComponentModel.DataAnnotations;

namespace NutriScan.Api.Models;

public class ValeursNutritionnelles
{
    public int Id { get; set; }

    public int ProduitId { get; set; }
    public Produit Produit { get; set; } = null!;

    // Nullable on purpose: missing values remain null ("donnee indisponible"), never silently 0.
    public double? Calories { get; set; }
    public double? MatieresGrasses { get; set; }
    public double? GraissesSaturees { get; set; }
    public double? Glucides { get; set; }
    public double? Sucres { get; set; }
    public double? Proteines { get; set; }
    public double? Sel { get; set; }
    public double? Fibres { get; set; }

    // Reference basis: "100g" or "100ml"
    [Required, MaxLength(10)]
    public string UniteReference { get; set; } = "100g";
}
