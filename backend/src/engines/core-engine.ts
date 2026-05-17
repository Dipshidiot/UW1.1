import { EngineRuntimeState, runtimeState } from './runtime-state';
import {
  createAchievementsSlice,
  createAnomalySlice,
  createBillsSlice,
  createCosmeticsSlice,
  createEngagementSlice,
  createHomeSlice,
  createInsightsSlice,
  createPointsSlice,
  createPromptSlice,
  createPuffletSlice,
  createThemeSlice,
  createUserSlice,
  createUsageSlice,
  createWeatherSlice,
} from './slices';
import type { AchievementsSliceState } from './slices/achievements.slice';
import type { AnomalySliceState } from './slices/anomaly.slice';
import type { BillsSliceState } from './slices/bills.slice';
import type { CosmeticsSliceState } from './slices/cosmetics.slice';
import type { EngagementSliceState } from './slices/engagement.slice';
import type { HomeSliceState } from './slices/home.slice';
import type { InsightsSliceState } from './slices/insights.slice';
import type { PointsSliceState } from './slices/points.slice';
import type { PromptSliceState } from './slices/prompt.slice';
import type { PuffletSliceState } from './slices/pufflet.slice';
import type { ThemeSliceState } from './slices/theme.slice';
import type { UserSliceState } from './slices/user.slice';
import type { UsageSliceState } from './slices/usage.slice';
import type { WeatherSliceState } from './slices/weather.slice';

const userSlice = createUserSlice();
const usageSlice = createUsageSlice();
const anomalySlice = createAnomalySlice();
const engagementSlice = createEngagementSlice();
const insightsSlice = createInsightsSlice();
const puffletSlice = createPuffletSlice();
const pointsSlice = createPointsSlice();
const homeSlice = createHomeSlice();
const weatherSlice = createWeatherSlice();
const billsSlice = createBillsSlice();
const themeSlice = createThemeSlice();
const cosmeticsSlice = createCosmeticsSlice();
const achievementsSlice = createAchievementsSlice();
const promptSlice = createPromptSlice();

let initialized = false;

export function initializeEngines(): void {
  if (initialized) {
    return;
  }

  const currentState = runtimeState.getState();
  runtimeState.setState({
    user: userSlice.getInitialState(),
    usage: usageSlice.getInitialState(),
    anomaly: anomalySlice.getInitialState(),
    engagement: engagementSlice.getInitialState(),
    insights: insightsSlice.getInitialState(),
    pufflet: puffletSlice.getInitialState(),
    points: pointsSlice.getInitialState(),
    home: homeSlice.getInitialState(),
    weather: weatherSlice.getInitialState(),
    bills: billsSlice.getInitialState(),
    theme: themeSlice.getInitialState(),
    cosmetics: cosmeticsSlice.getInitialState(),
    achievements: achievementsSlice.getInitialState(),
    prompt: promptSlice.getInitialState(),
  });

  initialized = true;

  void currentState;
}

export function getEngineState(): Readonly<ReturnType<EngineRuntimeState['getState']>> {
  return runtimeState.getState();
}

export function updateSlice(sliceName: 'user', update: Partial<UserSliceState>): void;
export function updateSlice(sliceName: 'usage', update: Partial<UsageSliceState>): void;
export function updateSlice(sliceName: 'anomaly', update: Partial<AnomalySliceState>): void;
export function updateSlice(sliceName: 'engagement', update: Partial<EngagementSliceState>): void;
export function updateSlice(sliceName: 'insights', update: Partial<InsightsSliceState>): void;
export function updateSlice(sliceName: 'pufflet', update: Partial<PuffletSliceState>): void;
export function updateSlice(sliceName: 'points', update: Partial<PointsSliceState>): void;
export function updateSlice(sliceName: 'home', update: Partial<HomeSliceState>): void;
export function updateSlice(sliceName: 'weather', update: Partial<WeatherSliceState>): void;
export function updateSlice(sliceName: 'bills', update: Partial<BillsSliceState>): void;
export function updateSlice(sliceName: 'theme', update: Partial<ThemeSliceState>): void;
export function updateSlice(sliceName: 'cosmetics', update: Partial<CosmeticsSliceState>): void;
export function updateSlice(sliceName: 'achievements', update: Partial<AchievementsSliceState>): void;
export function updateSlice(sliceName: 'prompt', update: Partial<PromptSliceState>): void;
export function updateSlice(
  sliceName:
    | 'user'
    | 'usage'
    | 'anomaly'
    | 'engagement'
    | 'insights'
    | 'pufflet'
    | 'points'
    | 'home'
    | 'weather'
    | 'bills'
    | 'theme'
    | 'cosmetics'
    | 'achievements'
    | 'prompt',
  update: Partial<
    | UserSliceState
    | UsageSliceState
    | AnomalySliceState
    | EngagementSliceState
    | InsightsSliceState
    | PuffletSliceState
    | PointsSliceState
    | HomeSliceState
    | WeatherSliceState
    | BillsSliceState
    | ThemeSliceState
    | CosmeticsSliceState
    | AchievementsSliceState
    | PromptSliceState
  >,
): void {
  if (!initialized) {
    initializeEngines();
  }

  const currentState = runtimeState.getState();

  switch (sliceName) {
    case 'user':
      runtimeState.updateState({ user: userSlice.applyUpdate(currentState.user, update as Partial<UserSliceState>) });
      return;
    case 'usage':
      runtimeState.updateState({ usage: usageSlice.applyUpdate(currentState.usage, update as Partial<UsageSliceState>) });
      return;
    case 'anomaly':
      runtimeState.updateState({ anomaly: anomalySlice.applyUpdate(currentState.anomaly, update as Partial<AnomalySliceState>) });
      return;
    case 'engagement':
      runtimeState.updateState({ engagement: engagementSlice.applyUpdate(currentState.engagement, update as Partial<EngagementSliceState>) });
      return;
    case 'insights':
      runtimeState.updateState({ insights: insightsSlice.applyUpdate(currentState.insights, update as Partial<InsightsSliceState>) });
      return;
    case 'pufflet':
      runtimeState.updateState({ pufflet: puffletSlice.applyUpdate(currentState.pufflet, update as Partial<PuffletSliceState>) });
      return;
    case 'points':
      runtimeState.updateState({ points: pointsSlice.applyUpdate(currentState.points, update as Partial<PointsSliceState>) });
      return;
    case 'home':
      runtimeState.updateState({ home: homeSlice.applyUpdate(currentState.home, update as Partial<HomeSliceState>) });
      return;
    case 'weather':
      runtimeState.updateState({ weather: weatherSlice.applyUpdate(currentState.weather, update as Partial<WeatherSliceState>) });
      return;
    case 'bills':
      runtimeState.updateState({ bills: billsSlice.applyUpdate(currentState.bills, update as Partial<BillsSliceState>) });
      return;
    case 'theme':
      runtimeState.updateState({ theme: themeSlice.applyUpdate(currentState.theme, update as Partial<ThemeSliceState>) });
      return;
    case 'cosmetics':
      runtimeState.updateState({ cosmetics: cosmeticsSlice.applyUpdate(currentState.cosmetics, update as Partial<CosmeticsSliceState>) });
      return;
    case 'achievements':
      runtimeState.updateState({
        achievements: achievementsSlice.applyUpdate(currentState.achievements, update as Partial<AchievementsSliceState>),
      });
      return;
    case 'prompt':
      runtimeState.updateState({ prompt: promptSlice.applyUpdate(currentState.prompt, update as Partial<PromptSliceState>) });
      return;
  }
}