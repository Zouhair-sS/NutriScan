# Deterministic Nutritional Score Formula (DRAFT)

> **Status:** Draft — finalize exact weights and cutoffs before implementing `CalculateurScore` in Phase 2.

## Principles (from Cahier des Charges)
- Score range: **0 to 100** (same product + same nutrients always produces the same score).
- Calculated on the **backend** in C# (`CalculateurScore`), **never** by the AI.
- Basis: **100 g** (solids) or **100 ml** (liquids).
- Color categories:
  - **Green (Bon choix):** _TBD (e.g., 70–100)_
  - **Orange (Moyen):** _TBD (e.g., 40–69)_
  - **Red (À limiter):** _TBD (e.g., 0–39)_

## Inputs to Score
- **Penalties (deduct points):** calories, sugars, saturated fats, salt, risky additives.
- **Bonuses (add points):** fiber, protein.
- **Reliability flag (`fiabiliteReduite`):** If essential fields (e.g., energy, sugars, saturated fat, salt) are missing, mark the score as less reliable or withhold it when too incomplete.
- **Personalization (separate from base 0–100 score):** allergen alerts and diet compatibility (`vegetarian`, `vegan`, avoided ingredients) from `PreferenceUtilisateur`.

## Threshold Table (to finalize)

| Criterion | Unit (per 100g/100ml) | Max Penalty / Bonus | Thresholds |
| :--- | :--- | :--- | :--- |
| Calories | kcal | _TBD_ | _TBD_ |
| Sugars | g | _TBD_ | _TBD_ |
| Saturated fat | g | _TBD_ | _TBD_ |
| Salt | g | _TBD_ | _TBD_ |
| Additives (risky) | count / risk level | _TBD_ | _TBD_ |
| Fiber | g | _TBD (+)_ | _TBD_ |
| Protein | g | _TBD (+)_ | _TBD_ |
