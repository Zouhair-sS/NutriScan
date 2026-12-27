using System.Text;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using NutriScan.Api.Data;
using NutriScan.Api.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

// Explicit MySQL 8.4 server version avoids failing during offline builds / `dotnet ef migrations add`.
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");
var effectiveConnectionString = string.IsNullOrWhiteSpace(connectionString)
    ? "Server=127.0.0.1;Port=3306;Database=nutriscan;"
    : connectionString;
var mysqlServerVersion = new MySqlServerVersion(new Version(8, 4, 9));
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseMySql(effectiveConnectionString, mysqlServerVersion));

// Domain services
builder.Services.AddScoped<IServiceAuthentification, ServiceAuthentification>();

// JWT Authentication (secret key lives strictly in user-secrets / environment variables)
var jwtKey = builder.Configuration["Jwt:Key"];
var jwtIssuer = builder.Configuration["Jwt:Issuer"] ?? "NutriScan.Api";
var jwtAudience = builder.Configuration["Jwt:Audience"] ?? "NutriScan.Mobile";

if (string.IsNullOrWhiteSpace(jwtKey) || jwtKey.Length < 32)
{
    throw new InvalidOperationException(
        "Jwt:Key is missing or shorter than 32 characters. Configure it using: dotnet user-secrets set \"Jwt:Key\" \"<random-secret>\"");
}

builder.Services
    .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            ValidIssuer = jwtIssuer,
            ValidAudience = jwtAudience,
            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey)),
            ClockSkew = TimeSpan.FromMinutes(1)
        };
    });

builder.Services.AddAuthorization();

// OpenAPI + Bearer security scheme so Swagger UI shows the Authorize padlock button.
builder.Services.AddOpenApi(options =>
{
    options.AddDocumentTransformer((document, context, ct) =>
    {
        document.Info.Title = "NutriScan API";
        document.Info.Version = "v1";

        var bearerScheme = new OpenApiSecurityScheme
        {
            Name = "Authorization",
            Type = SecuritySchemeType.Http,
            Scheme = "bearer",
            BearerFormat = "JWT",
            In = ParameterLocation.Header,
            Description = "Paste your JWT token here (without the 'Bearer ' prefix).",
            Reference = new OpenApiReference
            {
                Type = ReferenceType.SecurityScheme,
                Id = "Bearer"
            }
        };

        document.Components ??= new OpenApiComponents();
        document.Components.SecuritySchemes["Bearer"] = bearerScheme;
        document.SecurityRequirements.Add(new OpenApiSecurityRequirement
        {
            [bearerScheme] = Array.Empty<string>()
        });

        return Task.CompletedTask;
    });
});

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
    app.UseSwaggerUI(options =>
    {
        options.SwaggerEndpoint("/openapi/v1.json", "NutriScan API v1");
        options.RoutePrefix = "swagger";
    });
    app.UseCors("DevCors");
}

app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();

app.Run();
