# CHUNK 5 — BUYER ANALYTICS LAYER
(Defines analytics, pricing, exports, buyer portal, and predictive modeling.)

## 5.1 Analytics Scope
- Analytics operate on region-level, anonymized, aggregated data only.
- No user-level, household-level, or identity-linked analytics.
- No personal identifiers, no location tracking, no cross-dataset linking.
- Aggregation occurs on a fixed schedule via analyticsAggregationEngine.
- All analytics objects follow shapes defined in Chunk 1.

## 5.2 Aggregation Rules
- Weather aggregation: counts, frequencies, condition distributions, temperature bands.
- Bills aggregation: billType frequencies, monthly participation rates.
- Engagement aggregation: log frequency, streak distribution, theme/cosmetic usage counts.
- All aggregates must be region-coded.
- No raw logs stored beyond aggregation window.
- No outlier detection tied to individuals.

## 5.3 Anonymization Rules
- Strip all timestamps to month/day granularity before aggregation.
- Strip all user identifiers before aggregation.
- Strip all bill amounts unless user explicitly provides them.
- No unique combinations that could re-identify a user.
- Minimum aggregation threshold required before export.

## 5.4 Export Rules
- Exports are region-level only.
- Exports contain aggregated metrics only.
- Exports must never include raw logs.
- Exports must never include user identifiers.
- Exports must follow buyerExportSlice format.
- Export failures must retry with exponential backoff.
- Export formats: CSV, JSON (buyer-facing only; not user-facing).

## 5.5 Buyer Classes
- Starter — small utilities, local planners; limited regions + basic aggregates.
- Growth — mid-size utilities; more regions + engagement aggregates.
- Early Enterprise — large utilities; full region coverage + export automation.
- Enterprise — full analytics suite + predictive models.
- Strategic — custom modeling + historical datasets.

## 5.6 Pricing Evolution
Phase 1 (0–12 months)
- Starter: $19–$49/mo
- Growth: $99–$199/mo
- Early Enterprise: $299–$799/mo

Phase 2 (12–24 months)
- Basic: $99–$299/mo
- Professional: $499–$1,499/mo
- Enterprise: $2,000–$10,000+/mo

Phase 3 (24+ months)
- Advanced: $299–$799/mo
- Enterprise+: $1,499–$4,999/mo
- Strategic: $10,000–$50,000+/mo

## 5.7 Add-Ons
- Historical Data Pack — multi-year aggregates.
- Custom Region Pack — buyer-defined region boundaries.
- Predictive Modeling Pack — forecasted weather-behavior + bill-logging patterns.
- Export Automation Pack — scheduled exports.

## 5.8 Buyer Portal Rules
- Buyer portal displays region-level aggregates only.
- No user-level data visible anywhere.
- Buyers authenticate via API keys.
- Buyers may filter by region, month, billType, weather condition.
- Buyers may schedule exports.
- Buyers may download aggregated datasets.
- Buyer roles: Admin, Analyst, Viewer.

## 5.9 Predictive Modeling Rules
- Models operate on aggregated data only.
- No individual-level predictions.
- No behavioral scoring of users.
- Forecast outputs:
  - weather-behavior correlations
  - bill-logging participation trends
  - seasonal engagement patterns
- Models must be explainable and non-identifying.

## 5.10 API Rules
- All analytics APIs must follow shapes defined in Chunk 1.
- No API may expose user-level logs.
- All APIs must be versioned.
- Allowed endpoints:
  - GET analyticsAggregate
  - POST exportRequest
  - GET exportStatus
  - GET buyerPortalDashboard
- No endpoint may accept personal identifiers.

## 5.11 Compliance Rules
- Region-level minimum thresholds required for export.
- No re-identification attempts allowed.
- No demographic inference.
- No cross-dataset merging.
- No buyer access to raw logs.

## 5.12 Hard Constraints
- No personal data.
- No location tracking.
- No user-level analytics.
- No identity inference.
- No analytics visible to users.
- No Pufflet references to analytics.
- No analytics used for targeted messaging.

## 5.13 Summary
Chunk 5 defines how analytics are aggregated, how buyers access them, how pricing evolves, how exports work, and what constraints protect user privacy.

This completes the 5-chunk directive system.
