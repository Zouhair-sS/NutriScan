using System.Text.Json;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.ChangeTracking;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;
using NutriScan.Api.Models;

namespace NutriScan.Api.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public DbSet<Utilisateur> Utilisateurs => Set<Utilisateur>();
    public DbSet<PreferenceUtilisateur> PreferencesUtilisateurs => Set<PreferenceUtilisateur>();
    public DbSet<Produit> Produits => Set<Produit>();
    public DbSet<ValeursNutritionnelles> ValeursNutritionnelles => Set<ValeursNutritionnelles>();
    public DbSet<AnalyseNutritionnelle> AnalysesNutritionnelles => Set<AnalyseNutritionnelle>();
    public DbSet<AnalyseIA> AnalysesIA => Set<AnalyseIA>();
    public DbSet<HistoriqueScan> HistoriqueScans => Set<HistoriqueScan>();
    public DbSet<Favori> Favoris => Set<Favori>();
    public DbSet<SessionChat> SessionsChat => Set<SessionChat>();
    public DbSet<MessageChat> MessagesChat => Set<MessageChat>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        var stringListConverter = new ValueConverter<List<string>, string>(
            v => JsonSerializer.Serialize(v, (JsonSerializerOptions?)null),
            v => string.IsNullOrWhiteSpace(v)
                ? new List<string>()
                : JsonSerializer.Deserialize<List<string>>(v, (JsonSerializerOptions?)null) ?? new List<string>());

        var stringListComparer = new ValueComparer<List<string>>(
            (c1, c2) => c1 != null && c2 != null && c1.SequenceEqual(c2),
            c => c.Aggregate(0, (a, v) => HashCode.Combine(a, v.GetHashCode())),
            c => c.ToList());

        void ConfigureStringList<TEntity>(
            Microsoft.EntityFrameworkCore.Metadata.Builders.PropertyBuilder<List<string>> builder)
            where TEntity : class
        {
            builder
                .HasConversion(stringListConverter)
                .Metadata.SetValueComparer(stringListComparer);
            builder.HasColumnType("json");
        }

        // Utilisateur
        modelBuilder.Entity<Utilisateur>(entity =>
        {
            entity.ToTable("utilisateurs");
            entity.HasIndex(u => u.Email).IsUnique();
        });

        // PreferenceUtilisateur (1:1 with Utilisateur)
        modelBuilder.Entity<PreferenceUtilisateur>(entity =>
        {
            entity.ToTable("preferences_utilisateurs");
            entity.HasIndex(p => p.UtilisateurId).IsUnique();
            entity.HasOne(p => p.Utilisateur)
                .WithOne(u => u.Preferences)
                .HasForeignKey<PreferenceUtilisateur>(p => p.UtilisateurId)
                .OnDelete(DeleteBehavior.Cascade);

            ConfigureStringList<PreferenceUtilisateur>(entity.Property(p => p.RegimesAlimentaires));
            ConfigureStringList<PreferenceUtilisateur>(entity.Property(p => p.AllergenesAEviter));
            ConfigureStringList<PreferenceUtilisateur>(entity.Property(p => p.IngredientsAEviter));
        });

        // Produit
        modelBuilder.Entity<Produit>(entity =>
        {
            entity.ToTable("produits");
            entity.HasIndex(p => p.CodeBarres).IsUnique();
            entity.HasIndex(p => p.Categorie);

            ConfigureStringList<Produit>(entity.Property(p => p.Labels));
            ConfigureStringList<Produit>(entity.Property(p => p.Ingredients));
            ConfigureStringList<Produit>(entity.Property(p => p.Additifs));
            ConfigureStringList<Produit>(entity.Property(p => p.Allergenes));
        });

        // ValeursNutritionnelles (1:0..1 with Produit)
        modelBuilder.Entity<ValeursNutritionnelles>(entity =>
        {
            entity.ToTable("valeurs_nutritionnelles");
            entity.HasIndex(v => v.ProduitId).IsUnique();
            entity.HasOne(v => v.Produit)
                .WithOne(p => p.ValeursNutritionnelles)
                .HasForeignKey<ValeursNutritionnelles>(v => v.ProduitId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        // AnalyseNutritionnelle (1:0..1 with Produit)
        modelBuilder.Entity<AnalyseNutritionnelle>(entity =>
        {
            entity.ToTable("analyses_nutritionnelles");
            entity.HasIndex(a => a.ProduitId).IsUnique();
            entity.HasOne(a => a.Produit)
                .WithOne(p => p.AnalyseNutritionnelle)
                .HasForeignKey<AnalyseNutritionnelle>(a => a.ProduitId)
                .OnDelete(DeleteBehavior.Cascade);

            ConfigureStringList<AnalyseNutritionnelle>(entity.Property(a => a.PointsPositifs));
            ConfigureStringList<AnalyseNutritionnelle>(entity.Property(a => a.PointsVigilance));
            ConfigureStringList<AnalyseNutritionnelle>(entity.Property(a => a.AlertesAllergenes));
        });

        // AnalyseIA (1:0..* with Produit, optional scope per Utilisateur)
        modelBuilder.Entity<AnalyseIA>(entity =>
        {
            entity.ToTable("analyses_ia");
            entity.HasIndex(a => new { a.ProduitId, a.Langue, a.PrefsHash });

            entity.HasOne(a => a.Produit)
                .WithMany(p => p.AnalysesIA)
                .HasForeignKey(a => a.ProduitId)
                .OnDelete(DeleteBehavior.Cascade);

            entity.HasOne(a => a.Utilisateur)
                .WithMany()
                .HasForeignKey(a => a.UtilisateurId)
                .OnDelete(DeleteBehavior.SetNull);

            ConfigureStringList<AnalyseIA>(entity.Property(a => a.AspectsPositifs));
            ConfigureStringList<AnalyseIA>(entity.Property(a => a.PointsAttention));
            ConfigureStringList<AnalyseIA>(entity.Property(a => a.ExplicationsIngredients));
        });

        // HistoriqueScan
        modelBuilder.Entity<HistoriqueScan>(entity =>
        {
            entity.ToTable("historique_scans");
            entity.HasIndex(h => new { h.UtilisateurId, h.DateScan });

            entity.HasOne(h => h.Utilisateur)
                .WithMany(u => u.HistoriqueScans)
                .HasForeignKey(h => h.UtilisateurId)
                .OnDelete(DeleteBehavior.Cascade);

            entity.HasOne(h => h.Produit)
                .WithMany(p => p.HistoriqueScans)
                .HasForeignKey(h => h.ProduitId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        // Favori (unique pair per user & product)
        modelBuilder.Entity<Favori>(entity =>
        {
            entity.ToTable("favoris");
            entity.HasIndex(f => new { f.UtilisateurId, f.ProduitId }).IsUnique();

            entity.HasOne(f => f.Utilisateur)
                .WithMany(u => u.Favoris)
                .HasForeignKey(f => f.UtilisateurId)
                .OnDelete(DeleteBehavior.Cascade);

            entity.HasOne(f => f.Produit)
                .WithMany(p => p.Favoris)
                .HasForeignKey(f => f.ProduitId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        // SessionChat
        modelBuilder.Entity<SessionChat>(entity =>
        {
            entity.ToTable("sessions_chat");
            entity.HasIndex(s => new { s.UtilisateurId, s.DateCreation });

            entity.HasOne(s => s.Utilisateur)
                .WithMany(u => u.SessionsChat)
                .HasForeignKey(s => s.UtilisateurId)
                .OnDelete(DeleteBehavior.Cascade);

            entity.HasOne(s => s.Produit)
                .WithMany(p => p.SessionsChat)
                .HasForeignKey(s => s.ProduitId)
                .OnDelete(DeleteBehavior.SetNull);
        });

        // MessageChat
        modelBuilder.Entity<MessageChat>(entity =>
        {
            entity.ToTable("messages_chat");
            entity.HasIndex(m => new { m.SessionId, m.Horodatage });

            entity.HasOne(m => m.Session)
                .WithMany(s => s.Messages)
                .HasForeignKey(m => m.SessionId)
                .OnDelete(DeleteBehavior.Cascade);
        });
    }
}
