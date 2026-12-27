# NutriScan

Mobile application for scanning and analyzing food products with a **deterministic 0–100 nutritional score** and a **grounded Gemini AI assistant**.

> **Module:** Mobile Development (React Native) — EMSI Casablanca (IIR, 2026–2027)  
> **Team:** Zouhair Khayour *(Project Lead)* & Ismail Hanin *(Developer)*

---

## Tech Stack

| Layer | Language | Technologies | Purpose |
| :--- | :--- | :--- | :--- |
| **Mobile (`mobile/`)** | **JavaScript** *(required by module)* | React Native + Expo SDK 58, React Navigation, Context API, Expo Camera, AsyncStorage | Android/iOS UI, barcode scanning, offline cache |
| **Backend (`backend/`)** | **C#** | ASP.NET Core 9 Web API (Controllers), EF Core 9, Pomelo MySQL 9.0.0, JWT Auth, Swagger UI | REST API, auth, Open Food Facts proxy, scoring, Gemini proxy |
| **Database** | SQL | MySQL 8.4 (server) + AsyncStorage (phone cache) | Users, preferences, products, history, favorites, AI analyses, chats |
| **External APIs** | HTTP / JSON | Open Food Facts (ODbL, custom `User-Agent`) + **Gemini API (`gemini-3.5-flash-lite`)** | Product data, AI analysis & chatbot *(API key stays on backend only)* |

---

## Progress So Far (What We Have Done)

| Milestone | Status | Details |
| :--- | :---: | :--- |
| **Prerequisites & Environment** | ✅ Done | Node 24, Git, .NET 9 SDK, `dotnet-ef` 9.x, MySQL Server 8.4, MySQL Workbench, Expo Go |
| **Repository Structure & Docs** | ✅ Done | Clean monorepo (`backend/`, `mobile/`, `docs/`), unified `.gitignore`, `.editorconfig`, `main` + `develop` branches |
| **Database Schema (MySQL 8.4)** | ✅ Done | 10 domain models matching Figure 2, `AppDbContext`, native JSON columns, `InitialCreate` migration applied & verified in MySQL Workbench |
| **FR01 — Auth Backend + Swagger UI** | ✅ Done | JWT auth, PBKDF2 password hashing, `register`, `login`, `forgot-password`, `me`, `profile`, `password`, `account`, `/api/health`, Swagger UI at `/swagger` — **tested end-to-end against MySQL** |
| **Mobile Navigation & 15 Screen Skeletons** | ✅ Done | React Navigation v7 (AuthStack + Bottom Tabs + MainStack), `AsyncStorage`, `expo-camera` config, theme tokens, responsive helpers, `AuthContext` wired to FR01 backend, all 15 screens mapped to Figure 3 — **Android bundle verified** |
| **FR04–FR06 — Scan, Product Sheet & Score** | ⏳ Next | Open Food Facts proxy, deterministic `CalculateurScore`, barcode scanner, manual fallback |
| **FR11 — History & Offline Cache** | ⏳ Planned | Save scans to MySQL + `AsyncStorage`, searchable offline history |
| **FR02 / FR13 — Preferences & Profile** | ⏳ Planned | Language (`fr`/`en`/`ar`), diet, allergens, clear cache, delete account |
| **FR07–FR08 — Gemini AI Analysis & Chatbot** | ⏳ Planned | Grounded JSON analysis, product-aware chatbot, server-side caching (`gemini-3.5-flash-lite`) |
| **FR12, FR10, FR09 — Favorites, Compare & Alternatives** | ⏳ Planned | Favorites, side-by-side 100g/100ml comparison, healthier alternatives |
| **Testing, Docs & Final Demo** | ⏳ Planned | Jest + API tests, test report, user/technical docs, 10–15 min demo |

### What Already Works Right Now
- **Health check:** `GET /api/Health` → confirms API + live MySQL connection (`"database": "connected"`).
- **Auth endpoints (`/api/Auth/...`):**
  - `POST /register` — creates account (`201`), rejects duplicate emails (`409`), hashes password, sets default `fr` preferences & `estPremiereConnexion: true` (for Figure 3 first-login redirect).
  - `POST /login` — verifies hash, returns JWT token (`200`) or generic error (`401`).
  - `POST /forgot-password` — neutral non-enumerating v1 response (`200`).
  - `GET /me` *(JWT protected)* — returns logged-in user & preferences (`401` without token, `200` with token).
  - `PUT /profile` *(JWT protected)* — edits name/email with uniqueness check.
  - `PUT /password` *(JWT protected)* — verifies current password and updates hash.
  - `DELETE /account` *(JWT protected)* — deletes user and cascades related data.
- **Database (`nutriscan`):** 10 tables live in MySQL 8.4 — `utilisateurs`, `preferences_utilisateurs`, `produits`, `valeurs_nutritionnelles` *(nullable values so missing data stays `NULL`, never `0`)*, `analyses_nutritionnelles`, `analyses_ia`, `historique_scans`, `favoris`, `sessions_chat`, `messages_chat`.
- **Interactive testing:** Swagger UI available at `http://localhost:5080/swagger` with a **Bearer JWT `Authorize` button**.
- **Mobile app (Expo Go, pure JavaScript):**
  - Full React Navigation v7 structure (`AuthStack` + 5-tab bar + pushed stack screens) with **all 15 screens** mapped to Figure 3.
  - `AuthContext` + `AsyncStorage` + centralized API client (timeout, offline notice, `401` session-expiry redirect).
  - **Working live with the backend:** `Splash`, `Login`, `Register`, `ForgotPassword`, `Dashboard`, and `ProfileSettings` (edit profile, first-login banner, clear cache, logout, delete account, Open Food Facts ODbL credit).
  - **Styled navigable placeholders (Phases 2–4):** `Scanner`, `ProductDetail`, `NutritionalAnalysis`, `AiAnalysis`, `Alternatives`, `Comparison`, `Chatbot`, `History`, `Favorites`.

---

## Implementation Plan (4-Week Build Order)

All **`Essentielle`** features are built before **`Secondaire`** features:

### Phase 1 — Foundations & Auth *(Week 1)*
1. Repo setup, MySQL schema & domain models *(done ✅)*
2. **FR01** Auth backend + Swagger UI *(done ✅ — Zouhair)*
3. Mobile navigation, theme tokens, `AuthContext` & **15 screen placeholders** *(done ✅ — includes `Mot de passe oublié` as the 15th screen + Figure 3 flow)*
4. **FR03** Dashboard skeleton *(done ✅ — Zouhair)*

### Phase 2 — Scan, Product Sheet, Score & History *(Week 2)*
5. **FR04** Barcode scan (`expo-camera`) + manual entry + name search + backend Open Food Facts proxy with custom `User-Agent` & MySQL cache *(Ismail)*
6. **FR05** Product sheet (`"donnée indisponible"` for missing fields + ODbL credit) *(Ismail)*
7. **FR06** Deterministic C# `CalculateurScore` (0–100, green/orange/red, reliability warning, allergen/diet alerts) *(Ismail)*
8. **FR11** History auto-saved to MySQL + `AsyncStorage` (works offline) *(Ismail)*
9. Unit tests for `CalculateurScore` & mobile helpers *(Both)*

### Phase 3 — Preferences, Gemini AI & Error Resilience *(Week 3)*
10. **FR02** Preferences & **FR13** Profile/Settings *(Zouhair — done before AI so AI receives real user diet/allergens)*
11. **FR07** AI Product Analysis via Gemini `gemini-3.5-flash-lite` (structured JSON, cached in MySQL, never invents missing values or alters the score) *(Zouhair)*
12. **FR08** AI Chatbot (product context, chat history in MySQL, last ~10–15 messages sent per request) *(Zouhair)*
13. **FR12** Favorites + full error handling matrix *(Ismail + Both)*

### Phase 4 — Alternatives, Comparison, QA & Delivery *(Week 4)*
14. **FR10** Product comparison (2+ products per 100g/100ml) *(Ismail)*
15. **FR09** Healthier alternatives (same category, higher score + optional AI explanation) *(Zouhair)*
16. Final device testing, Jest/API test report, docs & 10–15 min demo *(Both)*

> See the full detailed plan in [implementation_plan.md](implementation_plan.md).

---

## Repository Structure

```text
NutriScan/
├── backend/              # ASP.NET Core 9 Web API (C#)
│   ├── Controllers/      # HealthController, AuthController, ...
│   ├── Data/             # AppDbContext & EF Core Migrations
│   ├── DTOs/             # Request/response contracts (AuthDtos, ...)
│   ├── Models/           # 10 domain entities matching Figure 2
│   └── Services/         # ServiceAuthentification, ...
├── mobile/               # React Native + Expo SDK 58 (JavaScript)
│   └── src/
│       ├── api/          # client.js, authApi.js
│       ├── components/   # ScreenContainer, PrimaryButton, FormInput, Card, Badge, ...
│       ├── context/      # AuthContext.js
│       ├── navigation/   # RootNavigator.js (AuthStack + MainTabs + MainStack)
│       ├── screens/      # All 15 screens (index.js barrel)
│       ├── storage/      # storage.js (AsyncStorage helpers)
│       ├── theme/        # index.js (colors, spacing, typography, score palette)
│       └── utils/        # responsive.js, validators.js
├── docs/                 # Architecture, screens map, scoring draft, notes
├── implementation_plan.md
├── .editorconfig
├── .gitignore
└── README.md
```

---

## How to Run on Your PC (Setup Guide for Teammates)

### 1. Prerequisites
- **Node.js** (LTS) & **Git**
- **.NET 9 SDK** (`winget install --id Microsoft.DotNet.SDK.9 -e`) — *use .NET 9, not .NET 10, so `Pomelo.EntityFrameworkCore.MySql` 9.0.0 works cleanly*
- **`dotnet-ef` 9.x** (`dotnet tool install --global dotnet-ef --version "9.0.*"`)
- **MySQL Server 8.4** (running on port `3306`) + **MySQL Workbench** *(optional GUI)*
- **Expo Go** app on your phone (for testing the mobile app later)

### 2. Clone & Checkout `develop`
```powershell
git clone https://github.com/Zouhair-sS/NutriScan.git
cd NutriScan
git checkout develop
```

### 3. Configure Private Secrets & Create Your Local Database
Passwords and API keys are **never** committed to Git. Store them locally using `dotnet user-secrets`:

```powershell
cd backend

# 1) Set your local MySQL root password
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "Server=127.0.0.1;Port=3306;Database=nutriscan;User=root;Password=YOUR_MYSQL_PASSWORD;"

# 2) Generate your own local random JWT signing key (384-bit)
$bytes = New-Object byte[] 48; [System.Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes); dotnet user-secrets set "Jwt:Key" ([Convert]::ToBase64String($bytes))

# 3) Apply the existing migration to create the `nutriscan` DB & 10 tables
dotnet ef database update
```

*(Later, in Phase 3, add your Gemini API key with: `dotnet user-secrets set "Gemini:ApiKey" "YOUR_KEY"`.)*

### 4. Run & Test the Backend
```powershell
cd backend
dotnet run
```
*(When testing from your phone over Wi-Fi, run `dotnet run --urls "http://0.0.0.0:5080"` instead so the phone can reach the API.)*

Open **`http://localhost:5080/swagger`** in your browser to test all endpoints interactively:
1. Run `GET /api/Health` → expect `200` and `"database": "connected"`.
2. Run `POST /api/Auth/register` → copy the returned `token`.
3. Click **`Authorize`** (top right) → paste the token (no `Bearer ` prefix).
4. Run `GET /api/Auth/me` → expect `200` with your profile.

### 5. Run the Mobile App (Expo Go)
```powershell
cd mobile
Copy-Item .env.example .env
# Edit .env and set EXPO_PUBLIC_API_URL to your PC's Wi-Fi IP (find it with `ipconfig`, not localhost)
npm install
npx expo start
```
Scan the QR code with **Expo Go** on the same Wi-Fi network. *(Allow Windows Firewall access on your private network if prompted.)*

---

## Git Workflow (Keep It Clean!)
- **`main`** — stable, demo-ready snapshots only.
- **`develop`** — shared integration branch where finished features meet.
- **`feature/<fr>-<name>`** — create from `develop` (e.g., `feature/fr04-scanner`), open a Pull Request back into `develop` reviewed by the other teammate.
- Commit prefixes: `feat:`, `fix:`, `docs:`, `test:`, `chore:`.
- **Never commit:** `.env`, passwords, JWT keys, Gemini API keys, `node_modules/`, `bin/`, or `obj/`.

---

## Additional Docs
- [implementation_plan.md](implementation_plan.md) — full step-by-step plan & AI/scoring flows
- [docs/architecture.md](docs/architecture.md) — 3-tier architecture, security & Open Food Facts rules
- [docs/screens-map.md](docs/screens-map.md) — all 15 screens, `FR01`–`FR13` mapping, Figure 3 notes & ownership
- [docs/scoring-formula.md](docs/scoring-formula.md) — draft deterministic 0–100 score specification
