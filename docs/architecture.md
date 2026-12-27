# Architecture — NutriScan

## 3-Tier Overview

NutriScan separates mobile UI, business logic/security, and external services:

```text
Mobile App (React Native + Expo, JavaScript)
  ├── Local Storage (AsyncStorage) — session, prefs, product cache, offline history
  └── REST / JSON + JWT ──► NutriScan Server (ASP.NET Core Web API, C# / .NET 9)
                              ├── MySQL 8.4 — users, prefs, products, history, favorites, chats
                              ├── Open Food Facts API — product lookup & search
                              └── Gemini API (gemini-3.5-flash-lite) — analyses & chatbot
```

## Confirmed Stack Decisions
- **Frontend:** JavaScript (functional components + Hooks, required by module instructions), React Native + Expo, React Navigation, Context API, Expo Camera, AsyncStorage.
- **Backend:** C# with ASP.NET Core 9 Web API (Controllers), Entity Framework Core 9 (`Pomelo.EntityFrameworkCore.MySql` 9.0.0), JWT Bearer auth, password hashing.
- **Database:** MySQL 8.4.
- **AI:** Google Gemini API using `gemini-3.5-flash-lite`.

## Security & API Rules
1. **No AI calls from mobile:** The Gemini API key lives **only** on the ASP.NET Core server (stored via `dotnet user-secrets` in development or environment variables in production).
2. **Passwords:** Never stored in plain text; always hashed server-side.
3. **Anti-hallucination:** Only verified product JSON, computed score, and user preferences are sent to Gemini. Missing values are flagged `"donnée indisponible"`. The AI never alters the 0–100 score or gives medical advice.
4. **Open Food Facts compliance:**
   - License: ODbL — NutriScan must credit Open Food Facts in the app.
   - Custom `User-Agent` header on every request.
   - Cache product responses in MySQL to minimize external requests and respect rate limits.
   - Product image rights vary; handle missing or non-reusable images gracefully.
