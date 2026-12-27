# NutriScan — Implementation Plan

Based on the **Cahier des Charges v1.0** (EMSI Casablanca, 18 Dec 2026 — Zouhair Khayour & Ismail Hanin), here is a clear, step-by-step plan to build NutriScan in 4 weekly iterations.

---

## 1. Architecture & Languages

NutriScan uses a **3-tier architecture**: the mobile app talks **only** to your backend API (never directly to the AI API), so your AI API key stays hidden and scoring rules live in one place.

```mermaid
flowchart LR
    Mobile["Mobile App (React Native + Expo, JavaScript)"]
    Local["Local Storage (AsyncStorage / SQLite)"]
    API["NutriScan Server (ASP.NET Core Web API, C#)"]
    DB["MySQL Database"]
    OFF["Open Food Facts API"]
    AI["AI Service API (Key on server only)"]

    Mobile <--> Local
    Mobile <-->|"JSON / REST + JWT"| API
    API <--> DB
    API <-->|"Custom User-Agent"| OFF
    API <--> AI
```

| Layer | Language | Technologies | Purpose |
| :--- | :--- | :--- | :--- |
| **Frontend (Mobile)** | **JavaScript** *(required by module rules)* | React Native + Expo, Functional Components & Hooks, React Navigation, Context API, Expo Camera | Android (and iOS if possible) UI, barcode scanning, global state |
| **Local Storage** | JavaScript | AsyncStorage or SQLite *(plus `expo-secure-store` recommended for JWT)* | Session, preferences, product cache, offline history |
| **Backend (Server)** | **C#** | ASP.NET Core Web API, Entity Framework Core, JWT Auth | REST API, deterministic scoring, Open Food Facts proxy, AI proxy |
| **Database** | SQL | MySQL | Users, preferences, cached products, history, favorites, AI analyses, chats |
| **External APIs** | HTTP / JSON | Open Food Facts (ODbL) + AI Provider *(to be chosen)* | Product data, AI analysis, AI chatbot |
| **Dev & Test Tools** | — | Git/GitHub (`main`, `develop`, `feature/*`), Swagger, Postman, Jest | Version control, API testing, unit tests |

---

## 2. Getting Started — Step-by-Step Setup

Your workspace `c:/PROJECTS/NutriScan` is currently empty. Follow these steps in order to go from zero to a working skeleton:

### Step 1: Install Prerequisites
- **Frontend:** Node.js (LTS), Git, and the **Expo Go** app on a physical phone (for fast camera/barcode testing).
- **Backend:** .NET SDK (8 or 9), `dotnet-ef` CLI tool, and **MySQL** (local install or Docker).
- **Testing:** Postman (plus built-in Swagger UI) and VS Code / Visual Studio / Rider.

### Step 2: Initialize the Repository Structure
Create one monorepo inside `c:/PROJECTS/NutriScan` with a clean separation and strict Git workflow (`main` → `develop` → `feature/...`, PR reviewed by the other teammate):

```text
NutriScan/
├── mobile/          # React Native + Expo (JavaScript)
│   └── src/
│       ├── api/         # REST client, interceptors, endpoints
│       ├── components/  # Reusable UI (ScoreBadge, ProductCard, EmptyState...)
│       ├── context/     # AuthContext, PreferencesContext, ProductContext
│       ├── navigation/  # AuthStack + MainTabs/Stack
│       ├── screens/     # All 15 screens
│       ├── storage/     # AsyncStorage / SQLite helpers
│       ├── theme/       # Colors, spacing, typography tokens
│       └── utils/       # Scaling, formatters, validators
├── backend/         # ASP.NET Core Web API (C#)
│   ├── Controllers/     # Auth, Products, Score, AI, Chat, History, Favorites, Profile
│   ├── Data/            # AppDbContext + EF Core Migrations
│   ├── DTOs/            # Request/response shapes
│   ├── Models/          # Entities matching Figure 2 (class diagram)
│   └── Services/        # ServiceAuthentification, ServiceProduit, CalculateurScore, ServiceIA
├── docs/            # Score formula, UML, meeting notes, test report
└── .gitignore       # Ignore node_modules, bin/obj, .env, secrets
```

Create GitHub Issues mapped to `FR01`–`FR13` on a GitHub Project board before writing features.

### Step 3: Scaffold the Backend (`backend/`)
1. Run `dotnet new webapi` inside `backend/`.
2. Add packages: **Entity Framework Core**, a **MySQL EF Core provider** (e.g., Pomelo), **JWT Bearer authentication**, **password hashing** (e.g., BCrypt or ASP.NET Identity `PasswordHasher`), and **Swagger**.
3. Create the models matching the spec's class diagram (Figure 2):
   - `Utilisateur`, `PreferenceUtilisateur`
   - `Produit`, `ValeursNutritionnelles`, `AnalyseNutritionnelle`, `AnalyseIA`
   - `HistoriqueScan`, `Favori`
   - `SessionChat`, `MessageChat`
4. Store secrets (MySQL connection string, JWT signing key, AI API key) in **dotnet user-secrets** or environment variables — **never** commit them to Git.
5. Run the initial EF Core migration to create the MySQL tables.
6. Enable CORS and bind the dev server so your phone on the same Wi-Fi (or a tunnel) can reach it.
7. Add a simple `GET /api/health` endpoint to verify DB connectivity.

### Step 4: Scaffold the Mobile App (`mobile/`)
1. Run `npx create-expo-app mobile` (JavaScript template).
2. Install core dependencies: React Navigation (`@react-navigation/native` + stack/bottom-tabs), `react-native-safe-area-context`, `react-native-screens`, `expo-camera`, `@react-native-async-storage/async-storage` (or `expo-sqlite`), and `expo-secure-store` (for JWT).
3. Create a single API config file (e.g., `EXPO_PUBLIC_API_URL`) pointing to your backend's local LAN IP (e.g., `http://192.168.x.x:5000/api`), not `localhost`, because a phone's `localhost` is the phone itself.
4. Define your central `theme/` (NutriScan green brand palette, green/orange/red score colors, font sizes, spacing).

### Step 5: Smoke-Test End to End
Open the app in Expo Go on your phone, hit `GET /api/health`, and confirm you get a `200 OK` JSON response back from ASP.NET Core + MySQL. Once that works, feature development is smooth.

---

## 3. How to Assure Mobile Responsiveness

React Native doesn't use CSS media queries — responsiveness comes from fluid layouts, safe areas, and smart testing:

1. **Flexbox & relative units first:** Use `flex`, percentages, `gap`, and `maxWidth` instead of hardcoded pixel widths/heights (`width: 380`). Cards and buttons should naturally stretch or shrink on any screen.
2. **Safe areas on every screen:** Wrap the app in `SafeAreaProvider` and use `SafeAreaView` / `useSafeAreaInsets` so content never hides behind notches, Dynamic Island, status bars, or Android/iOS bottom navigation bars.
3. **Scrollable layouts & keyboard safety:**
   - Wrap forms and long content (`Product Sheet`, `Settings`) in `ScrollView`.
   - Use `FlatList` for dynamic lists (`History`, `Favorites`, `Chat messages`, `Ingredients`).
   - Use `KeyboardAvoidingView` on Login, Register, Search, and especially the **AI Chatbot** so the keyboard never covers the input box or send button.
4. **Adaptive typography & dimensions:** Use `useWindowDimensions()` with a tiny helper for breakpoints (compact phones ~360px wide vs. standard/large phones ≥410px). Keep body text readable and use `flexShrink: 1` / `numberOfLines` where needed so long French/English/Arabic ingredient names or large OS font sizes never break cards.
5. **Images & camera aspect ratios:** Give product photos a flexible container with `resizeMode="contain"` (packaging photos vary wildly) and a clean fallback placeholder if missing. Give the scanner overlay responsive framing centered over the camera feed.
6. **Accessible touch targets & states:** Keep buttons at least ~44×44 dp. Design compact loading spinners, empty states, and error banners that fit without scrolling awkwardly.
7. **Plan for Arabic RTL early (`FR02`):** Use logical spacing (`marginStart`, `paddingEnd`) and keep text inside translation keys from day one so switching between FR / EN / AR (RTL via `I18nManager`) doesn't break layouts later.
8. **Testing checklist:** Regularly test every screen on:
   - a **small Android screen** (~360×640),
   - a **standard/large phone** (Android or iOS),
   - **with keyboard open** on input screens,
   - **with increased OS font scale**.

---

## 4. Order of Implementation (4-Week Build Sequence)

The rule from the spec is strict: **all `Essentielle` features first, `Secondaire` features after.** Full-stack ownership follows your team split so both members work across mobile, API, and DB.

### Phase 1 — Foundations & Authentication *(Week 1 | End goal: app opens, navigates, logs in)*
| Order | Feature | Priority | Owner | What to build |
| :---: | :--- | :--- | :--- | :--- |
| 1 | Repo, DB schema & skeletons | Base | Both | GitHub setup, EF Core models/migrations, React Navigation with all screen placeholders |
| 2 | **FR01** Account & Auth | Essentielle | Zouhair | `Register`, `Login`, `Forgot Password`, JWT + hashed passwords, `AuthContext`, persistent session, logout, edit/delete account API |
| 3 | **FR03** Dashboard *(basic)* | Essentielle | Zouhair | Home screen with Scan button, search bar, links to History, Favorites, AI Assistant, and recent scans |

### Phase 2 — Scan, Product Data, Deterministic Score & History *(Week 2 | End goal: scan shows sheet & score)*
| Order | Feature | Priority | Owner | What to build |
| :---: | :--- | :--- | :--- | :--- |
| 4 | **FR04** Barcode Scan & Search | Essentielle | Ismail | Expo Camera permission + scan screen, manual barcode input fallback, name search; backend calls Open Food Facts with custom `User-Agent` and caches in MySQL |
| 5 | **FR05** Product Sheet | Essentielle | Ismail | Name, brand, image, labels, nutrition per 100g/100ml, ingredients, additives, allergens; `"donnée indisponible"` when missing; ODbL source credit |
| 6 | **FR06** Nutritional Score | Essentielle | Ismail | Deterministic C# `CalculateurScore` (0–100, green/orange/red, reliability warning if key data missing, positives/watchouts, allergen/diet alerts) + `AnalyseNutritionnelle` screen |
| 7 | **FR11** History & Offline Cache | Essentielle | Ismail | Auto-save each scan to MySQL + local storage (`AsyncStorage` / `SQLite`), search, delete one/all, works offline |
| 8 | Early Unit Tests | Base | Both | Test `CalculateurScore` on backend + core helpers/components with Jest |

### Phase 3 — Preferences, AI Analysis, AI Chatbot & Error Resilience *(Week 3 | End goal: working AI & zero crashes)*
| Order | Feature | Priority | Owner | What to build |
| :---: | :--- | :--- | :--- | :--- |
| 9 | **FR02** Preferences & **FR13** Profile/Settings | Secondaire *(moved slightly ahead of AI so AI gets real user prefs)* | Zouhair | Diet (vegetarian, vegan…), allergens/ingredients to avoid, language (FR/EN/AR), clear local cache, logout, delete account |
| 10 | **FR07** AI Product Analysis | Essentielle | Zouhair | Backend `ServiceIA` + DB cache + `AnalyseIA` screen (structured sections, grounded in real product data) |
| 11 | **FR08** AI Chatbot | Essentielle | Zouhair | Chat sessions & messages in MySQL, product context, follow-up questions, new/past conversations UI |
| 12 | **FR12** Favorites + Full Error Matrix | Secondaire / Core quality | Ismail + Both | Add/remove/view favorites; handle every error case cleanly (offline, unknown product, camera denied, invalid barcode, AI/OFF down, expired JWT, empty states) |

### Phase 4 — Alternatives, Comparison, Tests & Deliverables *(Week 4 | End goal: final tested demo)*
| Order | Feature | Priority | Owner | What to build |
| :---: | :--- | :--- | :--- | :--- |
| 13 | **FR10** Product Comparison | Secondaire | Ismail | Select 2+ products (from history/favorites/search) and compare side-by-side per 100g/100ml |
| 14 | **FR09** Healthier Alternatives | Secondaire | Zouhair | Find same-category products with a higher score, show nutrient differences + optional AI explanation |
| 15 | QA, Docs & Demo | Deliverable | Both | Postman/Swagger/Jest test report, user guide, technical docs, individual task summary, 10–15 min final demo |

---

## 5. How Key Features Will Work Internally

### A. Barcode Scan & Deterministic Score (`FR04`–`FR06`)
1. Mobile scans barcode (or user enters it manually) and calls `GET /api/products/barcode/{code}`.
2. Backend checks **MySQL cache** first (avoiding unnecessary external calls and respecting Open Food Facts rate limits).
3. If missing or stale, backend calls Open Food Facts with your custom `User-Agent` (e.g., `NutriScan/1.0 (contact@example.com)`).
4. Backend normalizes fields into `Produit` + `ValeursNutritionnelles`, marks missing values explicitly (never replaces missing values with `0` or guesses!).
5. Backend runs `CalculateurScore` (pure deterministic C# logic):
   - Deducts points for sugar, salt, saturated fat, calories, and risky additives.
   - Adds points for fiber and protein.
   - Computes color band (green / orange / red) and `fiabiliteReduite = true` if essential nutrients are missing.
   - Checks user's allergens and diet rules.
6. Backend saves a `HistoriqueScan` entry and returns the product + score JSON.
7. Mobile renders the sheet and saves a copy in local storage so history works offline.

### B. AI Product Analysis (`FR07`) — Preventing Hallucinations
1. Mobile sends only `POST /api/ai/analyze/{produitId}` (it never sends free-form nutritional claims).
2. Backend loads the **verified** `Produit`, `ValeursNutritionnelles`, `AnalyseNutritionnelle` (score already computed), and user `PreferenceUtilisateur` from MySQL.
3. **Caching check:** If an `AnalyseIA` already exists for the same product + user preferences + language, return it immediately to save API quota.
4. Otherwise, backend builds a strict **system prompt** instructing the AI:
   - Only use the provided JSON data — never invent an ingredient, additive, or nutritional value.
   - Do **not** alter, question, or recompute the 0–100 score.
   - Do **not** diagnose diseases or give medical advice.
   - Mention clearly when data is `"donnée indisponible"`.
   - Separate verified product facts from general nutrition knowledge.
   - Reply strictly as structured JSON matching `AnalyseIA` fields (`evaluationGenerale`, `aspectsPositifs`, `pointsAttention`, `explicationsIngredients`, `compatibiliteRegime`, `recommandation`).
5. Backend validates the JSON response, stores it in MySQL, and returns it to the app.

### C. AI Chatbot (`FR08`)
```mermaid
sequenceDiagram
    participant App as Mobile App
    participant API as ASP.NET Core API
    participant DB as MySQL
    participant AI as AI Provider API

    App->>API: POST /api/chat/sessions (optional produitId)
    API->>DB: Save SessionChat
    API-->>App: sessionId

    App->>API: POST /api/chat/sessions/{id}/messages
    API->>DB: Load user prefs + linked product + last N messages
    API->>AI: System rules + verified product JSON + history + user question
    AI-->>API: Grounded answer (or timeout/error)
    API->>DB: Save user message + AI reply
    API-->>App: Message JSON (or friendly fallback message)
```

- **Context injection:** When the user taps "Ask AI" from a product sheet, `SessionChat.produitId` is set, so every message automatically receives that product's verified JSON + the user's allergies/diet. General nutrition questions work with `produitId = null`.
- **History & token control:** Store all messages in `MessageChat` for browsing later, but only send the **last ~10–15 messages** to the AI API so requests stay fast and cheap.
- **UX polish:** Use a `FlatList` inside `KeyboardAvoidingView`, show a typing/loading indicator, add 2–3 quick follow-up chips (e.g., *"Why this score?"*, *"Is it okay for my diet?"*), and let users start a new conversation or delete old ones.
- **Failure handling:** If the AI API times out or is down, show a clear retryable message — scanning, scoring, history, and favorites keep working normally.

### D. Comparison & Alternatives (`FR09` & `FR10`)
- **Comparison (`FR10`):** Pure backend/local comparison of 2+ `Produit` objects normalized strictly per `100g` or `100ml` (warn if mixing `100g` vs `100ml`).
- **Alternatives (`FR09`):** Backend searches Open Food Facts (or cached MySQL products) in the same category, runs `CalculateurScore` on candidates, returns the top higher-scoring items, and optionally sends the original + alternative JSON to the AI to explain the differences in plain language.

### E. Error Handling & Offline Strategy
- Centralize HTTP error handling in one mobile API interceptor:
  - `401 Unauthorized` → clear expired token and redirect cleanly to Login with a message.
  - Network error / offline → read from local cache (history, recent products) and display an offline banner.
  - `404 Product Not Found` → dedicated "Produit introuvable" screen with buttons to search by name or return Home.
  - `503` (Open Food Facts / AI down) → clear temporary-unavailable notice; rest of the app stays usable.
- Camera denied → explain why camera is needed and highlight the manual barcode/search option.
- Empty History / Favorites → friendly empty-state component with a CTA to scan the first product.

---

## 6. Decisions to Lock In Before Writing Code

These small details are open or ambiguous in the PDF and should be decided up front:

1. **AI provider & API key:** Pick one (e.g., Gemini API or OpenAI API) and confirm rate limits / cost tier.
2. **Exact scoring formula (`CalculateurScore`):** Write down the exact point deductions/bonuses and green/orange/red thresholds in `docs/` so the score is transparent and easy to defend in the demo.
3. **The 15th screen:** The spec says 15 screens (PDF p.5 / doc p.3) and names 14 (*accueil/splash, inscription, connexion, tableau de bord, scanner, fiche produit, analyse nutritionnelle, analyse IA, alternatives, comparaison, chatbot, historique, favoris, profil et paramètres*). Decide the 15th (e.g., *Mot de passe oublié*, *Produit introuvable*, or split *Profil* and *Paramètres*).
4. **Missing Figure 3:** The spec references an activity diagram (Figure 3 on PDF p.6 / doc p.4) that isn't included in this 10-page PDF — add it to your repo/final technical documentation.
5. **Local storage choice:** Pick **AsyncStorage + `expo-secure-store`** (fastest for a 4-week build) or **SQLite (`expo-sqlite`)** (stronger if you want rich offline SQL search over history).
