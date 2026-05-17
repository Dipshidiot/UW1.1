# CHUNK 4 — EXTENSIBILITY + CONSTRAINTS
(Defines how the system extends + what it must never do.)

## 4.1 Extensibility Rules
- New features must attach to existing slices and engines.
- New visuals must attach to themes/cosmetics.
- New Pufflet behaviors must use personality + mood systems.
- New onboarding screens must follow transparency rules.
- New analytics must remain region-level, anonymized, aggregated.
- New UI components must respect accessibility + localization.
- New achievements must not require perfection or punishment.
- New prompts must follow prompt rotation + frequency rules.
- New seasonal content must not create FOMO.
- New personality traits must modify tone only, not logic.

## 4.2 Hard System Constraints
- No personal identifiers.
- No exact location.
- No tracking.
- No user-level analytics.
- No cross-dataset linking.
- No re-identification vectors.
- No duplicate logic across files.
- No naming drift from Chunk 1.
- No token-minimalism violations.
- No emotional tone inside directives.
- No behavior that implies guilt, pressure, or obligation.
- No gameplay-affecting cosmetics or themes.
- No Pufflet references to analytics, buyers, or pricing.

## 4.3 Structural Constraints
- Slices must remain single-purpose.
- Engines must remain single-responsibility.
- Engines must not modify slices outside their defined outputs.
- No circular dependencies between engines.
- No slice may store personal data.
- No engine may infer personal identity.
- No engine may override accessibility or localization settings.

## 4.4 UI Constraints
- UI must remain functional without animations.
- UI must support text scaling.
- UI must support high-contrast mode.
- UI must not block logging actions.
- UI must not show analytics or buyer-facing data.
- UI must not show streak loss or punishment states.

## 4.5 Data Constraints
- All logs must be user-initiated.
- All logs must be user-deletable.
- No automatic weather or bill logging.
- No background data collection.
- No storing raw text from user input.
- No storing financial amounts unless user chooses to.
- No storing timestamps beyond what is required for streaks + aggregation.

## 4.6 Error Handling Rules
- Errors must not break user flow.
- Weather/bill logs must preserve user input on failure.
- RetryQueue handles silent retries.
- Pufflet provides gentle reassurance, not technical details.
- UI fallback must remain functional without animations.
- Analytics failures must queue and retry automatically.
- Export failures must retry with exponential backoff.
- Network failures must trigger offline mode with queued sync.

## 4.7 Testing Architecture
- Unit tests must cover slices + engines deterministically.
- Integration tests must cover weather + bills + Pufflet interactions.
- Directive tests must ensure token-minimalism + no duplication.
- Analytics tests must validate region-level aggregation.
- UI snapshot tests must ensure visual stability.
- No test may require personal data.

## 4.8 API Contract Constraints
- All API objects must follow the shapes defined in Chunk 1.
- No API may accept or return personal identifiers.
- No API may expose user-level logs to buyers.
- WeatherLog API returns updated streak + points only.
- BillsLog API returns updated streak + points only.
- AnalyticsAggregate API returns region-level aggregates only.
- BuyerExport API returns file link only.
- PuffletState API returns mood, memory, personality only.
- All APIs must be versioned.

## 4.9 Analytics Constraints
- Analytics must remain region-level.
- No user-level analytics.
- No household-level analytics.
- No demographic inference.
- No behavioral prediction tied to individuals.
- Predictive models must operate on aggregated data only.

## 4.10 Seasonal System Constraints
- Seasonal effects must respect reduceMotion.
- Seasonal content must not override user themes.
- Seasonal achievements must be optional.
- Seasonal Pufflet forms must be cosmetic only.

## 4.11 Localization Constraints
- All text must be externalized.
- No inline strings in UI components.
- Pluralization must follow locale rules.
- Date/time must follow locale + timezone.
- Tone must remain culturally neutral.

## 4.12 Accessibility Constraints
- reduceMotion must disable animations globally.
- textScale must apply to all text, including Pufflet bubbles.
- highContrast must override theme palettes.
- All interactive elements must meet tap-target minimums.
- All Pufflet actions must have alt-text equivalents.

## 4.13 System Boundaries
- Frontend handles Pufflet, UI, logging, rewards.
- Backend handles analytics, exports, buyer portal.
- Directives govern structure, not implementation.
- No cross-chunk duplication.

## 4.14 Summary
Chunk 4 defines how the system extends, what it must never do, and the constraints that preserve safety, privacy, accessibility, localization, analytics integrity, and token-minimalism.

Chunk 5 defines analytics, pricing, buyer portal, and export logic.
