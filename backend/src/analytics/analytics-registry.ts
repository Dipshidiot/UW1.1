import { ExtensionCategory, registerAnalyticsExtension } from '../extensibility';
import { getEngineState } from '../engines';

import { AnalyticsCategory, analyticsContextSchema, analyticsResultSchema, type AnalyticsModule } from './analytics-types';
import { runAnomalyPipeline } from './pipelines/anomaly.pipeline';
import { runEngagementPipeline } from './pipelines/engagement.pipeline';
import { runInsightsPipeline } from './pipelines/insights.pipeline';
import { runUsagePipeline } from './pipelines/usage.pipeline';

const moduleOrder: AnalyticsCategory[] = [
  AnalyticsCategory.Usage,
  AnalyticsCategory.Anomaly,
  AnalyticsCategory.Engagement,
  AnalyticsCategory.Insights,
];

const analyticsModules: AnalyticsModule[] = [];

export function registerAnalyticsModule(module: AnalyticsModule): void {
  const engineState = getEngineState();

  analyticsContextSchema.parse({
    engineState,
    timestamp: new Date().toISOString(),
    source: 'analytics-registry',
    input: {},
  });

  analyticsResultSchema.parse(module.run({
    engineState,
    timestamp: new Date().toISOString(),
    source: 'analytics-registry',
    input: {},
  }));

  registerAnalyticsExtension({
    metadata: {
      id: `analytics.${module.id}`,
      name: module.id,
      category: ExtensionCategory.Analytics,
      version: module.version,
      compatibility: {
        minEngineVersion: '1.0.0',
        minRuntimeVersion: '1.0.0',
        compatibleEngineVersions: ['1.0.0'],
        compatibleRuntimeVersions: ['1.0.0'],
      },
      description: module.description,
    },
    inputShape: {},
    outputShape: {},
    dependencies: ['engine', 'behavioral', 'extensibility'],
    readOnlySlices: ['usage', 'anomaly', 'engagement', 'insights'],
    invariants: ['analytics-read-only-input', 'engine-mediated-output'],
  });

  const existing = analyticsModules.find((item) => item.id === module.id);
  if (existing) {
    throw new Error(`Analytics module ${module.id} is already registered.`);
  }

  analyticsModules.push(module);
}

export function getAnalyticsModules(): AnalyticsModule[] {
  return [...analyticsModules].sort((left, right) => {
    const categoryDelta = moduleOrder.indexOf(left.category) - moduleOrder.indexOf(right.category);
    if (categoryDelta !== 0) {
      return categoryDelta;
    }

    return left.id.localeCompare(right.id);
  });
}

export function initializeAnalyticsRegistry(): void {
  if (analyticsModules.length > 0) {
    return;
  }

  registerAnalyticsModule({
    id: 'usage.module',
    category: AnalyticsCategory.Usage,
    version: '1.0.0',
    description: 'Usage analytics pipeline module',
    validate: () => true,
    run: runUsagePipeline,
  });

  registerAnalyticsModule({
    id: 'anomaly.module',
    category: AnalyticsCategory.Anomaly,
    version: '1.0.0',
    description: 'Anomaly analytics pipeline module',
    validate: () => true,
    run: runAnomalyPipeline,
  });

  registerAnalyticsModule({
    id: 'engagement.module',
    category: AnalyticsCategory.Engagement,
    version: '1.0.0',
    description: 'Engagement analytics pipeline module',
    validate: () => true,
    run: runEngagementPipeline,
  });

  registerAnalyticsModule({
    id: 'insights.module',
    category: AnalyticsCategory.Insights,
    version: '1.0.0',
    description: 'Insights analytics pipeline module',
    validate: () => true,
    run: runInsightsPipeline,
  });
}
