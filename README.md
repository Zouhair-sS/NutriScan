# NutriScan

Mobile application for scanning and analyzing food products with deterministic nutritional scoring (0–100) and a grounded Gemini AI assistant.

> Built for the **Mobile Development (React Native)** module at EMSI Casablanca (IIR, 2026–2027).  
> **Team:** Zouhair Khayour (Project Lead) & Ismail Hanin (Developer)

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Mobile (`mobile/`)** | React Native + Expo (**JavaScript**), React Navigation, Context API, Expo Camera, AsyncStorage |
| **Backend (`backend/`)** | ASP.NET Core Web API (**C#**, .NET 9), Entity Framework Core, JWT Auth |
| **Database** | MySQL 8.4 (remote/server) + AsyncStorage (offline cache on phone) |
| **External APIs** | Open Food Facts (ODbL, called via backend with custom `User-Agent`) & Gemini API (`gemini-3.5-flash-lite`, key on backend only) |

---

## Repository Structure

```text
NutriScan/
├── backend/              # ASP.NET Core Web API (C# / .NET 9)
│   ├── Controllers/      # REST endpoints (Auth, Products, AI, Chat, History, ...)
│   ├── Data/             # AppDbContext & EF Core Migrations
│   ├── DTOs/             # Request / response contracts
│   ├── Models/           # Database entities
│   └── Services/         # Auth, Product/OFF, Score Calculator, Gemini AI
├── mobile/               # React Native + Expo app (JavaScript)
│   └── src/
│       ├── api/          # REST client & API helpers
│       ├── components/   # Reusable UI components
│       ├── context/      # Auth, Preferences & Product contexts
│       ├── navigation/   # Auth stack & main navigation
│       ├── screens/      # All 15 screens
│       ├── storage/      # AsyncStorage helpers
│       ├── theme/        # Colors, spacing & typography tokens
│       └── utils/        # Responsive scaling, validators & formatters
├── docs/                 # Architecture, scoring rules, screen map, meeting notes
├── .editorconfig         # Shared formatting conventions
├── .gitignore            # Keeps secrets, build outputs & node_modules out of Git
└── README.md
```

---

## Git Workflow

- `main` — stable, demo-ready versions only.
- `develop` — shared integration branch.
- `feature/<fr-code>-<short-name>` — one branch per feature (e.g., `feature/fr04-scanner`), opened from `develop` and merged back via Pull Request reviewed by the other teammate.
- Use clear commit prefixes: `feat:`, `fix:`, `docs:`, `test:`, `chore:`.

**Security rule:** Never commit passwords, JWT keys, `.env` files, or the Gemini API key. Store backend secrets with `dotnet user-secrets`.

---

## Quick Start

### Backend (`backend/`)
```powershell
cd backend
dotnet restore
dotnet run
```
Health check: `http://localhost:5080/api/health`

### Mobile (`mobile/`)
```powershell
cd mobile
Copy-Item .env.example .env
# Edit .env to set EXPO_PUBLIC_API_URL to your PC's local Wi-Fi IP
npm install
npx expo start
```
Scan the QR code with **Expo Go** on your phone (same Wi-Fi network as this PC).

---

## Documentation
- [docs/architecture.md](docs/architecture.md) — 3-tier architecture, security rules, Open Food Facts constraints
- [docs/screens-map.md](docs/screens-map.md) — All 15 screens, FR01–FR13 mapping, and team ownership
- [docs/scoring-formula.md](docs/scoring-formula.md) — Draft deterministic 0–100 score specification
