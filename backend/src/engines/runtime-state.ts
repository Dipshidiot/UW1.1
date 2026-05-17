import { z } from 'zod';

export const engineStateSchema = z.object({
  user: z.object({
    id: z.string(),
    preferences: z.record(z.unknown()),
    onboardingComplete: z.boolean(),
  }),
  usage: z.object({
    logs: z.array(z.record(z.unknown())),
    timestamps: z.array(z.string()),
    normalizedValues: z.record(z.unknown()),
  }),
  anomaly: z.object({
    flags: z.array(z.string()),
    thresholds: z.record(z.number()),
    detectionMetadata: z.record(z.unknown()),
  }),
  engagement: z.object({
    userActions: z.array(z.record(z.unknown())),
    sessionMetrics: z.record(z.unknown()),
    interactionPatterns: z.array(z.record(z.unknown())),
  }),
  insights: z.object({
    computedInsights: z.array(z.record(z.unknown())),
    trendSummaries: z.array(z.record(z.unknown())),
    recommendations: z.array(z.record(z.unknown())),
  }),
  pufflet: z.object({
    id: z.string(),
    name: z.string(),
    mood: z.enum(['calm', 'playful', 'sleepy', 'cheerful']),
    memory: z.record(z.unknown()),
    lastReaction: z.string(),
  }),
  points: z.object({
    currentPoints: z.number(),
    lifetimePoints: z.number(),
  }),
  home: z.object({
    environmentEffects: z.record(z.unknown()),
    seasonalState: z.string(),
  }),
  weather: z.object({
    logs: z.array(
      z.object({
        condition: z.enum(['sunny', 'cloudy', 'rainy', 'stormy', 'snowy', 'windy']),
        temperature: z.number().nullable(),
        feelsLike: z.number().nullable(),
        windy: z.boolean(),
        timestamp: z.string(),
      }),
    ),
    hasLoggedToday: z.boolean(),
    lastLoggedAt: z.string().nullable(),
  }),
  bills: z.object({
    enabledBills: z.array(z.enum(['electricity', 'water', 'gas', 'internet', 'waste', 'other'])),
    billHistory: z.array(
      z.object({
        billType: z.enum(['electricity', 'water', 'gas', 'internet', 'waste', 'other']),
        amount: z.number().nullable(),
        timestamp: z.string(),
        month: z.number(),
        year: z.number(),
      }),
    ),
    lastLoggedPerBill: z.record(z.string()),
    monthlyStatus: z.record(z.boolean()),
  }),
  theme: z.object({
    activeTheme: z.string(),
    unlockedThemes: z.array(z.string()),
  }),
  cosmetics: z.object({
    activeItems: z.array(z.string()),
    unlockedItems: z.array(z.string()),
  }),
  achievements: z.object({
    unlocked: z.array(z.string()),
    progress: z.record(z.number()),
  }),
  prompt: z.object({
    dailyPrompt: z.string().nullable(),
    promptHistory: z.array(z.string()),
  }),
});

export type EngineState = z.infer<typeof engineStateSchema>;

const defaultEngineState: EngineState = {
  user: {
    id: '',
    preferences: {},
    onboardingComplete: false,
  },
  usage: {
    logs: [],
    timestamps: [],
    normalizedValues: {},
  },
  anomaly: {
    flags: [],
    thresholds: {},
    detectionMetadata: {},
  },
  engagement: {
    userActions: [],
    sessionMetrics: {},
    interactionPatterns: [],
  },
  insights: {
    computedInsights: [],
    trendSummaries: [],
    recommendations: [],
  },
  pufflet: {
    id: 'pufflet-1',
    name: 'Pufflet',
    mood: 'calm',
    memory: {},
    lastReaction: 'Ready to support you today.',
  },
  points: {
    currentPoints: 0,
    lifetimePoints: 0,
  },
  home: {
    environmentEffects: {},
    seasonalState: 'neutral',
  },
  weather: {
    logs: [],
    hasLoggedToday: false,
    lastLoggedAt: null,
  },
  bills: {
    enabledBills: ['electricity', 'water', 'internet'],
    billHistory: [],
    lastLoggedPerBill: {},
    monthlyStatus: {},
  },
  theme: {
    activeTheme: 'default',
    unlockedThemes: ['default'],
  },
  cosmetics: {
    activeItems: [],
    unlockedItems: [],
  },
  achievements: {
    unlocked: [],
    progress: {},
  },
  prompt: {
    dailyPrompt: null,
    promptHistory: [],
  },
};

export class EngineRuntimeState {
  private state: EngineState = engineStateSchema.parse(defaultEngineState);

  public getState(): EngineState {
    return deepFreeze(deepClone(this.state));
  }

  public setState(nextState: EngineState): void {
    this.state = engineStateSchema.parse(nextState);
  }

  public updateState(nextState: Partial<EngineState>): void {
    this.state = engineStateSchema.parse({
      ...this.state,
      ...nextState,
    });
  }
}

function deepClone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function deepFreeze<T>(value: T): T {
  if (value === null || typeof value !== 'object') {
    return value;
  }

  Object.freeze(value);

  for (const key of Object.keys(value as Record<string, unknown>)) {
    const nestedValue = (value as Record<string, unknown>)[key];
    if (nestedValue && typeof nestedValue === 'object' && !Object.isFrozen(nestedValue)) {
      deepFreeze(nestedValue);
    }
  }

  return value;
}

export const runtimeState = new EngineRuntimeState();