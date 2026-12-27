# Screens Map & Ownership

All **15 screens** mapped to `FR01`–`FR13`, Figure 3 (activity diagram), and team ownership.

## Screen List (15)

| # | Screen | Route Name (proposed) | Requirement | Priority | Owner |
| :---: | :--- | :--- | :--- | :--- | :--- |
| 1 | Accueil (Splash) | `Splash` | FR01 / Fig. 3 (`Session valide ?`) | Essentielle | Zouhair |
| 2 | Inscription | `Register` | FR01 | Essentielle | Zouhair |
| 3 | Connexion | `Login` | FR01 | Essentielle | Zouhair |
| 4 | Mot de passe oublié | `ForgotPassword` | FR01 *(15th screen)* | Essentielle | Zouhair |
| 5 | Tableau de bord | `Dashboard` | FR03 | Essentielle | Zouhair |
| 6 | Scanner | `Scanner` | FR04 | Essentielle | Ismail |
| 7 | Fiche produit | `ProductDetail` | FR05 | Essentielle | Ismail |
| 8 | Analyse nutritionnelle | `NutritionalAnalysis` | FR06 | Essentielle | Ismail |
| 9 | Analyse IA | `AiAnalysis` | FR07 | Essentielle | Zouhair |
| 10 | Alternatives | `Alternatives` | FR09 | Secondaire | Zouhair |
| 11 | Comparaison | `Comparison` | FR10 | Secondaire | Ismail |
| 12 | Chatbot IA | `Chatbot` | FR08 | Essentielle | Zouhair |
| 13 | Historique | `History` | FR11 | Essentielle | Ismail |
| 14 | Favoris | `Favorites` | FR12 | Secondaire | Ismail |
| 15 | Profil et paramètres | `ProfileSettings` | FR02 / FR13 | Secondaire | Zouhair |

## Key Flow Notes (from Figure 3)
- **Splash:** Checks `Session valide ?` → valid loads session & prefs from AsyncStorage straight to `Dashboard`; invalid goes to Auth stack.
- **First login:** Checks `1re connexion ?` → prompts user to configure preferences (language FR/EN/AR, diet, allergens) before landing on `Dashboard`.
- **Camera denied:** Explains permission and offers manual barcode or name search fallback.
- **Offline / cache check:** Checks local cache and connectivity before calling Open Food Facts; shows clear error screens instead of crashing.
- **Settings:** Allows clearing local cache, logging out, and deleting the account.
