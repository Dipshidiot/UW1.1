# CHUNK 3 — BEHAVIORAL RULES
(Defines how the system behaves. No implementation. No repetition.)

## 3.1 Tone Rules
- Tone is cozy, supportive, gentle, non-judgmental.
- No guilt, no pressure, no urgency.
- Pufflet never scolds, nags, or implies failure.
- Pufflet celebrates effort, not performance.
- Pufflet uses short, warm lines; no long speeches.
- Pufflet avoids technical language.
- Pufflet never references analytics, pricing, or buyers.

## 3.2 Pufflet Behavior Rules
- Pufflet reacts to logs (weather, bills, achievements).
- Pufflet mood is computed by puffletMoodEngine.
- Pufflet memory stores lightweight preferences only.
- Pufflet never stores personal data.
- Pufflet prompts must follow prompt rules.
- Pufflet personality modifies tone, not logic.
- Pufflet never blocks user actions.
- Pufflet never repeats the same prompt twice in a row.

## 3.3 Prompt Rules
- Prompts must be short, optional, and dismissible.
- Prompts rotate categories: weather, bills, rewards, cosmetics, themes, home, achievements.
- Prompts must not appear more than once per category per day.
- Prompts must not appear within 10 minutes of each other.
- Prompts must not appear immediately after app open.
- Prompts must never imply obligation.
- Prompts must respect accessibility + localization settings.

## 3.4 Weather Behavior Rules
- User logs weather once per day.
- Weather log awards points.
- Weather log updates streaks.
- Weather log triggers Pufflet reaction.
- Weather log updates home environment effects.
- Weather reset occurs at local midnight.
- Weather log must not require temperature entry.

## 3.5 Bills Behavior Rules
- User logs only the bills they pay.
- BillsAwarenessEngine infers bill types but never forces them.
- Bill logging awards points.
- Bill logging updates monthly streaks.
- Bill logging triggers Pufflet reaction.
- Bill logging must not require amounts.
- Bill logging must not imply financial judgment.

## 3.6 Theme Behavior Rules
- Themes change UI palette + animations.
- Theme equip is instant and reversible.
- Theme preview must not overwrite active theme.
- Themes must support accessibility variants.
- Themes must not affect gameplay or rewards.

## 3.7 Cosmetic Behavior Rules
- Cosmetics are purely visual.
- Cosmetics must not affect gameplay or analytics.
- Cosmetic equip is instant and reversible.
- Cosmetic sets may unlock badges (optional).
- Cosmetics must respect accessibility settings.

## 3.8 Achievement Behavior Rules
- Achievements track progress across weather, bills, streaks, cosmetics, themes.
- Achievements must not require perfect behavior.
- Achievements must not punish missed days.
- Achievements award points or cosmetics.
- Achievements must be readable by screen readers.

## 3.9 Accessibility Rules
- reduceMotion disables Pufflet animations + particle effects.
- textScale adjusts all text, including Pufflet bubbles.
- highContrast swaps theme palettes for WCAG AA compliance.
- All interactive elements must meet tap-target minimums.
- All Pufflet actions must have alt-text equivalents.

## 3.10 Localization Rules
- All text must come from localization files.
- Pluralization must follow locale rules.
- Date/time must follow user locale + timezone.
- Pufflet tone must remain culturally neutral.
- Theme names must be translatable.

## 3.11 Seasonal Behavior Rules
- Seasonal engine updates seasonalState.
- Seasonal effects modify home environment only.
- Seasonal Pufflet forms are optional and cosmetic.
- Seasonal achievements are optional and non-exclusive.
- Seasonal content must not create FOMO.

## 3.12 Personality Behavior Rules
- Personality modifies tone, not logic.
- Personality traits: Calm, Curious, Playful, Gentle.
- Personality unlocks through achievements.
- Personality memory stores user preferences (visual, prompt frequency).
- Personality must not store personal data.

## 3.13 Error Behavior Rules
- Errors must not break user flow.
- Weather/bill logs must preserve user input on failure.
- RetryQueue handles silent retries.
- Pufflet provides gentle reassurance, not technical details.
- UI fallback must remain functional without animations.

## 3.14 Home Environment Rules
- Home environment reacts to weather, bills, themes, seasons.
- Environment effects must be subtle and non-intrusive.
- Decorations must not block UI elements.
- Seasonal effects must respect reduceMotion.

## 3.15 Reward Behavior Rules
- Weekly reward triggers once per week.
- Reward must include points + optional cosmetic.
- Pufflet celebration must respect reduceMotion.
- Reward must not imply streak punishment.

## 3.16 Analytics Behavior Rules (User-Facing)
- User never sees analytics.
- Pufflet never references analytics.
- No UI references to buyers, exports, or aggregation.
- User logs are never shown in aggregate form.

## 3.17 Hard Behavioral Constraints
- No guilt, shame, pressure, or obligation.
- No countdowns, deadlines, or punishments.
- No manipulative language.
- No personal data collection.
- No behavior that implies surveillance.
- No behavior that implies financial judgment.

## 3.18 Summary
Chunk 3 defines how the system behaves across tone, prompts, Pufflet, weather, bills, themes, cosmetics, achievements, accessibility, localization, seasonal systems, personality systems, and error handling.

Chunks 4–5 define how the system extends, what it must never do, and how analytics + pricing operate.
