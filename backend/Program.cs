using Microsoft.EntityFrameworkCore;
using NutriScan.Api.Data;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddOpenApi();

// Explicit MySQL 8.4 server version avoids failing during offline builds / `dotnet ef migrations add`.
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");
var effectiveConnectionString = string.IsNullOrWhiteSpace(connectionString)
    ? "Server=127.0.0.1;Port=3306;Database=nutriscan;"
    : connectionString;
var mysqlServerVersion = new MySqlServerVersion(new Version(8, 4, 9));
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseMySql(effectiveConnectionString, mysqlServerVersion));

// Allow mobile dev clients (Expo / web preview) to reach the API during development.
builder.Services.AddCors(options =>
{
    options.AddPolicy("DevCors", policy =>
        policy.AllowAnyOrigin()
              .AllowAnyHeader()
              .AllowAnyMethod());
});

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.UseCors("DevCors");
}

app.UseAuthorization();
app.MapControllers();

app.Run();
