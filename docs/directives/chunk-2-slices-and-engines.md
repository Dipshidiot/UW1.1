# CHUNK 2 — SLICES + ENGINES
(Defines state + behavior. No prose. No logic. No repetition.)

## 2.1 SLICES (STATE CONTAINERS)
(Each slice = one line: purpose + key fields.)

weatherSlice
Daily weather logs; fields: condition, temperature, feelsLike, windy, timestamp, hasLoggedToday.

billsSlice
Bill types + monthly logs; fields: enabledBills[], billHistory[], lastLoggedPerBill{}, monthlyStatus.

pointsSlice
Reward currency; fields: currentPoints, lifetimePoints.

puffletSlice
Pufflet identity + visuals; fields: activePuffletId, ownedPufflets[], cosmetics{}, personality, mood, memory{}.

themeSlice
Themes; fields: activeThemeId, ownedThemes[], themeCollections[].

cosmeticsSlice
Cosmetics; fields: ownedCosmetics[], sets[], recentlyUnlocked[].

achievementsSlice
Achievements; fields: unlocked[], progressById{}, badges[].

promptSlice
Prompt state; fields: lastPromptType, lastPromptAt, queue[], reminderWindow.

homeSlice
Home environment; fields: decorItems[], activeDecor[], environmentEffects{}, seasonalState.

userSlice
User profile; fields: userId, displayName, preferences{}, streaks{}, timeZone.

analyticsAggregateSlice
Region-level analytics; fields: weatherAgg{}, billsAgg{}, engagementAgg{}, region.

buyerExportSlice
Export state; fields: exportQueue[], lastExportAt, formats[].

## 2.2 OPTIONAL SLICES
accessibilitySlice
Accessibility; fields: reduceMotion, textScale, highContrast.

localizationSlice
Localization; fields: locale, strings{}, pluralRules{}.

seasonalSlice
Seasonal; fields: currentSeason, seasonalEffects{}.

personalitySlice
Personality; fields: activePersonality, unlockedPersonalities[], memory{}.

errorSlice
Errors; fields: lastError, retryQueue[].

## 2.3 ENGINES (BEHAVIOR UNITS)
(Each engine = one line: purpose + inputs + outputs.)

bubblePromptEngine
Builds + schedules prompts; reads slices; writes promptSlice + uiSlice.

weatherLogEngine
Logs weather + awards points; updates weatherSlice, pointsSlice, achievementsSlice, puffletSlice, homeSlice.

weatherResetEngine
Resets daily weather at midnight; updates weatherSlice.

billsLogEngine
Logs bills + awards points; updates billsSlice, pointsSlice, achievementsSlice, puffletSlice, homeSlice.

billsAwarenessEngine
Infers which bills user pays; updates billsSlice.

weeklyRewardEngine
Computes weekly reward; updates pointsSlice, achievementsSlice, puffletSlice, uiSlice.

themeEquipEngine
Equips theme; updates themeSlice, puffletSlice, uiSlice.

themePreviewEngine
Previews theme; updates uiSlice.

cosmeticEquipEngine
Equips cosmetics; updates puffletSlice.

achievementsEngine
Updates achievement progress; updates achievementsSlice, pointsSlice, puffletSlice.

puffletMoodEngine
Computes Pufflet mood; updates puffletSlice.

homeScreenEngine
Updates environment effects; updates homeSlice.

analyticsAggregationEngine
Aggregates logs into region-level analytics; updates analyticsAggregateSlice.

buyerExportEngine
Prepares exports; updates buyerExportSlice.

buyerPortalEngine
Handles buyer access; reads analyticsAggregateSlice.

## 2.4 OPTIONAL ENGINES
accessibilityEngine
Applies accessibility settings; updates uiSlice.

localizationEngine
Loads strings + plural rules; updates localizationSlice.

seasonalEngine
Updates seasonal effects; updates seasonalSlice + homeSlice.

personalityEngine
Updates Pufflet personality + memory; updates personalitySlice + puffletSlice.

errorEngine
Processes retryQueue; updates errorSlice.

## 2.5 SUMMARY
Chunk 2 defines all state containers and all behavior units.
Chunks 3–5 define how they behave, how they extend, and how analytics + pricing operate.
