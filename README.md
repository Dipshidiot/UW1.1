# UtilitiesWatch Master README

## 1) Project Overview
- Dual system: consumer app with Pufflet for weather and bills; buyer analytics backend for anonymized, region-level insights.
- Product goals: cozy, supportive, emotionally safe, user-controlled.
- Analytics goals: privacy-first, aggregated, long-term value.

## 2) Core Principles
- Cozy, supportive, non-judgmental.
- No guilt, pressure, or nagging.
- User chooses what to log.
- User controls data.
- No personal identifiers, exact location, tracking, or selling personal data.
- Analytics stay region-level, anonymized, aggregated.
- Files stay short, structured, non-repetitive; define once, reference everywhere.

## 3) Directive System
- Chunk 1: Global Definitions
- Chunk 2: Slices + Engines
- Chunk 3: Behavioral Rules
- Chunk 4: Extensibility + Constraints
- Chunk 5: Buyer Analytics Layer

## 4) Folder Structure
- `/frontend/pufflet`
- `/frontend/weather`
- `/frontend/bills`
- `/frontend/themes`
- `/frontend/cosmetics`
- `/frontend/achievements`
- `/frontend/home`
- `/frontend/ui`
- `/frontend/onboarding`
- `/frontend/buyer-portal-ui`
- `/backend/analytics`
- `/backend/aggregation`
- `/backend/exports`
- `/backend/buyer-portal`
- `/backend/auth`
- `/backend/db`
- `/backend/api`
- `/docs/directives`
- `/docs/architecture`
- `/docs/pricing`
- `/docs/analytics`
- `/docs/onboarding`

## 5) Slices
- `weatherSlice`: `condition, temp, feelsLike, windy, loggedAt, hasLoggedToday`
- `billsSlice`: `enabledBills[], billHistory[], lastLoggedPerBill{}, monthlyStatus`
- `pointsSlice`: `currentPoints, lifetimePoints`
- `puffletSlice`: `activePuffletId, ownedPufflets[], cosmetics{}, personality, mood, memory{}`
- `themeSlice`: `activeThemeId, ownedThemes[], themeCollections[]`
- `cosmeticsSlice`: `ownedCosmetics[], sets[], recentlyUnlocked[]`
- `achievementsSlice`: `unlocked[], progressById{}, badges[]`
- `promptSlice`: `lastPromptType, lastPromptAt, queue[], reminderWindow`
- `homeSlice`: `decorItems[], activeDecor[], environmentEffects{}, seasonalState`
- `userSlice`: `userId, displayName, preferences{}, streaks{}, timeZone`
- `analyticsAggregateSlice`: `weatherAgg{}, billsAgg{}, engagementAgg{}, region`
- `buyerExportSlice`: `exportQueue[], lastExportAt, formats[]`
- `accessibilitySlice`: `reduceMotion, textScale, highContrast`
- `localizationSlice`: `locale, strings{}, pluralRules{}`
- `seasonalSlice`: `currentSeason, seasonalEffects{}`
- `personalitySlice`: `activePersonality, unlockedPersonalities[], memory{}`
- `errorSlice`: `lastError, retryQueue[]`

## 6) Engines
- `bubblePromptEngine`: builds and schedules prompts; writes `promptSlice`, `uiSlice`.
- `weatherLogEngine`: logs weather and awards points; updates weather, points, achievements, Pufflet, home.
- `weatherResetEngine`: resets daily weather at midnight.
- `billsLogEngine`: logs bills and awards points; updates bills, points, achievements, Pufflet, home.
- `billsAwarenessEngine`: infers likely bills; updates `billsSlice`.
- `weeklyRewardEngine`: computes weekly reward; updates points, achievements, Pufflet, UI.
- `themeEquipEngine`: equips theme; updates theme, Pufflet, UI.
- `themePreviewEngine`: previews theme; updates UI.
- `cosmeticEquipEngine`: equips cosmetics; updates Pufflet.
- `achievementsEngine`: updates achievement progress; updates achievements, points, Pufflet.
- `puffletMoodEngine`: computes Pufflet mood; updates Pufflet.
- `homeScreenEngine`: updates environment effects; updates home.
- `analyticsAggregationEngine`: aggregates logs into region-level analytics; updates analytics aggregates.
- `buyerExportEngine`: prepares exports; updates export state.
- `buyerPortalEngine`: handles buyer access; reads analytics aggregates.
- `accessibilityEngine`: applies accessibility settings to UI.
- `localizationEngine`: loads strings and plural rules.
- `seasonalEngine`: updates seasonal effects.
- `personalityEngine`: updates Pufflet personality and memory.
- `errorEngine`: processes retry queue.

## 7) Onboarding
- Explain what the app does, what it collects, what it does not collect, why the data matters emotionally, and Pufflet’s role.
- Screens: Welcome, What We Collect, What We Don’t Collect, Why Your Data Matters, Consent Moment.
- Tone: cozy, safe, supportive.

## 8) Privacy
- No personal identifiers, exact location, tracking, or selling personal data.
- User can delete all logs at any time.
- User chooses what to log.

## 9) Buyer Analytics
- Region-level only; no user-level data, no identifiers, no cross-dataset linking, no re-identification vectors.
- Pricing phases: Phase 1 Starter/Growth/Early Enterprise; Phase 2 Basic/Professional/Enterprise; Phase 3 Advanced/Enterprise+/Strategic.
- Add-ons: Historical Data Pack, Custom Region Pack, Predictive Modeling Pack.
- Portal: custom dashboards, scheduled reports, buyer roles, API keys, predictive models.

## 10) VS Code Rules
- Always reference the 5-chunk directive system.
- Never redefine Global Definitions.
- Keep files compressed and modular.
- Use existing slices and engines; do not duplicate logic.
- Pufflet stays cozy and non-judgmental.
- Analytics stay anonymized and region-level.
- No personal data may be introduced.

## 11) Contribution
- Use feature branches.
- Keep commits small and descriptive.
- Follow folder and naming conventions.
- Update directive files when adding features.

## 12) Roadmap
- MVP: Pufflet, weather, bills, points, cosmetics, themes, onboarding, basic analytics.
- Phase 1: weekly rewards, achievements, basic buyer portal, Starter tier.
- Phase 2: predictive analytics, Growth/Early Enterprise, theme collections, personality system.
- Phase 3: full enterprise analytics, API access, Strategic tier, seasonal Pufflet forms.
