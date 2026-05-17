# CHUNK 1 — GLOBAL DEFINITIONS
(Defines what exists. No behavior. No logic. No repetition.)

## 1.1 Core Objects
Pufflet
Virtual companion with:
- id
- name
- visuals (aura, trail, accessories, background)
- personality (trait, tone)
- mood
- memory{}

Weather Log
Daily entry with:
- condition
- temperature
- feelsLike
- windy
- timestamp
- hasLoggedToday

Bill Log
Monthly entry with:
- billType
- amount (optional)
- timestamp
- month/year
- enabledBills[]

Points
Reward currency with:
- currentPoints
- lifetimePoints

Themes
UI packages with:
- themeId
- palette
- animations
- accessibilityVariants

Cosmetics
Collectibles with:
- cosmeticId
- category
- setId (optional)

Achievements
Unlocks with:
- achievementId
- progress
- unlocked
- reward

Prompts
UI bubbles with:
- promptType
- timestamp
- queue[]

Home Environment
Dynamic visuals with:
- decorItems[]
- activeDecor[]
- environmentEffects{}
- seasonalState

User Profile
Non-personal identity with:
- userId
- displayName (optional)
- preferences{}
- streaks{}
- timeZone

## 1.2 Analytics Objects
Analytics Aggregate
Region-level aggregates:
- weatherAgg{}
- billsAgg{}
- engagementAgg{}
- region

Buyer Export
Export bundles:
- exportQueue[]
- lastExportAt
- formats[]

## 1.3 Optional System Objects
Accessibility System
- reduceMotion
- textScale
- highContrast

Localization System
- locale
- strings{}
- pluralRules{}

Seasonal System
- currentSeason
- seasonalEffects{}

Personality System
- activePersonality
- unlockedPersonalities[]
- memory{}

Error System
- lastError
- retryQueue[]

API Contract System
Object shapes for:
- weatherLogRequest
- billsLogRequest
- analyticsAggregateResponse
- exportRequest
- puffletStateResponse
- theme/cosmetic equip requests

## 1.4 Naming Conventions
- Slices: camelCaseSlice
- Engines: camelCaseEngine
- Components: PascalCase
- Files: kebab-case
- Directives: chunk-x-name.md
- Analytics: analytics-*
- Buyer portal: buyer-*

## 1.5 Data Rules
- No personal identifiers
- No exact location
- No tracking
- No cross-dataset linking
- No re-identification vectors
- Region-level analytics only
- User-controlled logs
- User-deletable data

## 1.6 Token-Minimalism Rules
- Define once; reference everywhere
- No repeated definitions
- Slices = one line
- Engines = one line
- No long paragraphs
- No emotional prose
- Directive files < 1,000 tokens
- Copilot prioritizes brevity + modularity

## 1.7 System Loops
Daily Loop
- Weather log
- Pufflet reaction
- Mood update
- Prompt rotation

Weekly Loop
- Weekly reward
- Achievement updates
- Pufflet celebration

Monthly Loop
- Bill logging
- Bill awareness
- Monthly streak update

Analytics Loop
- Aggregation
- Export queue
- Buyer portal updates

## 1.8 Allowed Data Types
- primitives
- arrays
- objects
- timestamps
- region codes
- no PII

## 1.9 Hard Constraints
- No personal data
- No location tracking
- No user-level analytics
- No duplicate logic
- No naming drift
- No token-minimalism violations
- No emotional tone inside directives

## 1.10 Extensibility Definitions
- New features attach to existing slices/engines
- New visuals attach to themes/cosmetics
- New analytics remain region-level
- New Pufflet behaviors follow personality/mood systems
- New onboarding screens follow transparency rules

## 1.11 System Boundaries
- Frontend: Pufflet, UI, logging, rewards
- Backend: analytics, exports, buyer portal
- Directives: structure only
- No cross-chunk duplication

## 1.12 Summary
Chunk 1 defines what exists.
Chunks 2–5 define how it behaves, how it extends, and how it monetizes.
