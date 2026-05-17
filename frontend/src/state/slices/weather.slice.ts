import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { getWeather, logWeather, type WeatherDto } from '../../api/endpoints';
import { unlockAchievement, addProgress } from './achievements.slice';
import { applyWeatherPuffletReaction, enqueuePuffletChatBubble, setPuffletAnimations } from './pufflet.slice';
import type { RootState } from '../store';

const WEATHER_PROMPT_POOL = [
  "Hey! Want to log today's weather?",
  "Looks like a new day. What's the weather like?",
  "Quick check-in! How's the weather out there?",
  "Weather time! What's it looking like today?",
  'Can you tell me today\'s weather?',
  "Let's log today's weather together!",
] as const;

const WEATHER_THANK_YOU_PROMPTS = [
  'Nice! Thanks for logging the weather.',
  "Got it! You're on a streak.",
  "Weather saved! You're doing great.",
  'Thanks! That helps me keep track.',
] as const;

const MORNING_PROMPT = 'Good morning! Want to log today\'s weather?';

function getLocalDateKey(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function dateKeyFromIso(iso: string): string {
  return getLocalDateKey(new Date(iso));
}

function computeStreak(logs: WeatherDto['logs']): number {
  if (logs.length === 0) {
    return 0;
  }

  const uniqueDaysDesc = Array.from(new Set(logs.map((entry) => dateKeyFromIso(entry.timestamp)))).sort((a, b) =>
    a > b ? -1 : 1,
  );

  const today = new Date();
  let streak = 0;

  for (let index = 0; index < uniqueDaysDesc.length; index += 1) {
    const expected = new Date(today.getFullYear(), today.getMonth(), today.getDate() - index);
    if (uniqueDaysDesc[index] !== getLocalDateKey(expected)) {
      break;
    }
    streak += 1;
  }

  return streak;
}

function nextPromptIndex(lastPromptIndex: number | null): number {
  if (lastPromptIndex === null) {
    return 0;
  }
  return (lastPromptIndex + 1) % WEATHER_PROMPT_POOL.length;
}

interface WeatherSliceState {
  data: WeatherDto | null;
  loading: boolean;
  error: string | null;
  pointsEarned: number;
  todayLogged: boolean;
  streak: number;
  lastWeatherEntry: WeatherDto['logs'][number] | null;
  temperaturePointsAwardedToday: boolean;
  history: WeatherDto['logs'];
  weatherPrompt: string | null;
  weatherButtonVisible: boolean;
  bubbleDismissed: boolean;
  usedPromptIndexes: number[];
  lastPromptIndex: number | null;
  weatherPromptPriority: number;
  puffletIdle: boolean;
  higherPriorityPromptActive: boolean;
  weatherAnimations: string[];
  postLogPrompt: string | null;
  chatBubbleQueue: string[];
  lastResetDateKey: string;
}

const initialState: WeatherSliceState = {
  data: null,
  loading: false,
  error: null,
  pointsEarned: 0,
  todayLogged: false,
  streak: 0,
  lastWeatherEntry: null,
  temperaturePointsAwardedToday: false,
  history: [],
  weatherPrompt: WEATHER_PROMPT_POOL[0],
  weatherButtonVisible: true,
  bubbleDismissed: false,
  usedPromptIndexes: [0],
  lastPromptIndex: 0,
  weatherPromptPriority: 2,
  puffletIdle: true,
  higherPriorityPromptActive: false,
  weatherAnimations: [],
  postLogPrompt: null,
  chatBubbleQueue: [],
  lastResetDateKey: getLocalDateKey(new Date()),
};

export const fetchWeather = createAsyncThunk('weather/fetch', async () => getWeather());

export const postWeatherLog = createAsyncThunk(
  'weather/log',
  async (payload: { condition: string; temperature?: number; feelsLike?: number; windy?: boolean }) =>
    logWeather(payload),
);

/**
 * Enhanced weather log with rewards
 */
export const postWeatherLogWithRewards = createAsyncThunk(
  'weather/logWithRewards',
  async (
    payload: { condition: string; temperature?: number; feelsLike?: number; windy?: boolean },
    { dispatch },
  ) => {
    const result = await dispatch(postWeatherLog(payload));

    if (result.payload) {
      const hasTemperature = typeof payload.temperature === 'number' && !Number.isNaN(payload.temperature);
      const pointsEarned = 1 + (hasTemperature ? 5 : 0);

      dispatch(unlockAchievement('first-weather'));
      dispatch(addProgress({ achievementId: 'weather_tracker', amount: 1 }));

      dispatch(
        applyWeatherPuffletReaction({
          mood: hasTemperature ? 'excited' : 'happy',
          lastReaction: 'Nice weather update. Great job!',
        }),
      );
      dispatch(setPuffletAnimations(['happy hop', 'sparkle burst', 'proud pose']));
      dispatch(enqueuePuffletChatBubble('Nice! Thanks for logging the weather.'));

      return {
        data: result.payload,
        pointsEarned,
        temperaturePointsAwardedToday: hasTemperature,
      };
    }

    return result.payload;
  },
);

const weatherSlice = createSlice({
  name: 'weather',
  initialState,
  reducers: {
    resetPointsEarned(state) {
      state.pointsEarned = 0;
    },
    dismissWeatherBubble(state) {
      state.bubbleDismissed = true;
      state.weatherPrompt = null;
      state.weatherButtonVisible = false;
    },
    setPuffletIdle(state, action: PayloadAction<boolean>) {
      state.puffletIdle = action.payload;
    },
    setHigherPriorityPromptActive(state, action: PayloadAction<boolean>) {
      state.higherPriorityPromptActive = action.payload;
    },
    triggerWeatherAttentionBounce(state) {
      state.weatherAnimations = ['attention bounce'];
    },
    clearWeatherAnimations(state) {
      state.weatherAnimations = [];
    },
    runWeatherDailyReset(state) {
      const todayKey = getLocalDateKey(new Date());
      if (state.lastResetDateKey === todayKey) {
        return;
      }

      state.todayLogged = false;
      state.temperaturePointsAwardedToday = false;
      state.pointsEarned = 0;
      state.weatherButtonVisible = true;
      state.bubbleDismissed = false;
      state.usedPromptIndexes = [];
      state.lastPromptIndex = null;
      state.weatherPrompt = MORNING_PROMPT;
      state.postLogPrompt = null;
      state.weatherAnimations = [];
      state.chatBubbleQueue = [MORNING_PROMPT];
      state.lastResetDateKey = todayKey;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeather.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWeather.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
        state.history = action.payload.logs;
        state.lastWeatherEntry = action.payload.logs[action.payload.logs.length - 1] ?? null;
        state.todayLogged = action.payload.hasLoggedToday;
        state.temperaturePointsAwardedToday =
          state.todayLogged && state.lastWeatherEntry !== null && state.lastWeatherEntry.temperature !== null;
        state.streak = computeStreak(action.payload.logs);

        if (state.todayLogged) {
          state.weatherPrompt = null;
          state.weatherButtonVisible = false;
        } else if (!state.bubbleDismissed) {
          const index = nextPromptIndex(state.lastPromptIndex);
          state.lastPromptIndex = index;
          state.usedPromptIndexes.push(index);
          state.weatherPrompt = WEATHER_PROMPT_POOL[index];
          state.weatherButtonVisible = true;
          state.chatBubbleQueue = [WEATHER_PROMPT_POOL[index]];
        }
      })
      .addCase(fetchWeather.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'Failed to load weather';
      })
      .addCase(postWeatherLog.fulfilled, (state, action) => {
        state.data = action.payload as WeatherDto;
        state.history = action.payload.logs;
        state.lastWeatherEntry = action.payload.logs[action.payload.logs.length - 1] ?? null;
        state.todayLogged = action.payload.hasLoggedToday;
        state.streak = computeStreak(action.payload.logs);
        state.pointsEarned = 1;
        state.weatherButtonVisible = false;
        state.bubbleDismissed = true;
        state.weatherPrompt = null;
      })
      .addCase(postWeatherLogWithRewards.fulfilled, (state, action) => {
        const payload = action.payload as
          | {
              data: WeatherDto;
              pointsEarned: number;
              temperaturePointsAwardedToday: boolean;
            }
          | WeatherDto;

        if ('data' in payload) {
          state.data = payload.data;
          state.pointsEarned = payload.pointsEarned;
          state.temperaturePointsAwardedToday = payload.temperaturePointsAwardedToday;
          state.history = payload.data.logs;
          state.lastWeatherEntry = payload.data.logs[payload.data.logs.length - 1] ?? null;
          state.todayLogged = payload.data.hasLoggedToday;
          state.streak = computeStreak(payload.data.logs);
        } else {
          state.data = payload;
          state.history = payload.logs;
          state.lastWeatherEntry = payload.logs[payload.logs.length - 1] ?? null;
          state.todayLogged = payload.hasLoggedToday;
          state.temperaturePointsAwardedToday =
            payload.hasLoggedToday && (payload.logs[payload.logs.length - 1]?.temperature ?? null) !== null;
          state.streak = computeStreak(payload.logs);
          state.pointsEarned = 1;
        }

        state.weatherButtonVisible = false;
        state.bubbleDismissed = true;
        state.weatherAnimations = ['happy hop', 'sparkle burst', 'proud pose', 'good job'];

        const thankYouIndex = nextPromptIndex(state.lastPromptIndex);
        state.lastPromptIndex = thankYouIndex;
        state.usedPromptIndexes.push(thankYouIndex);
        state.postLogPrompt = WEATHER_THANK_YOU_PROMPTS[thankYouIndex % WEATHER_THANK_YOU_PROMPTS.length];
        state.chatBubbleQueue = state.postLogPrompt !== null ? [state.postLogPrompt] : [];
        state.weatherPrompt = null;
      });
  },
});

export const {
  resetPointsEarned,
  dismissWeatherBubble,
  setPuffletIdle,
  setHigherPriorityPromptActive,
  triggerWeatherAttentionBounce,
  clearWeatherAnimations,
  runWeatherDailyReset,
} = weatherSlice.actions;

export const selectWeather = (state: RootState): WeatherDto | null => state.weather.data;
export const selectPointsEarned = (state: RootState): number => state.weather.pointsEarned;
export const selectWeatherTodayLogged = (state: RootState): boolean => state.weather.todayLogged;
export const selectWeatherStreak = (state: RootState): number => state.weather.streak;
export const selectWeatherLastEntry = (state: RootState): WeatherDto['logs'][number] | null => state.weather.lastWeatherEntry;
export const selectWeatherTemperaturePointsAwardedToday = (state: RootState): boolean =>
  state.weather.temperaturePointsAwardedToday;
export const selectWeatherHistory = (state: RootState): WeatherDto['logs'] => state.weather.history;
export const selectWeatherPrompt = (state: RootState): string | null => state.weather.weatherPrompt;
export const selectWeatherPostLogPrompt = (state: RootState): string | null => state.weather.postLogPrompt;
export const selectWeatherChatBubbleQueue = (state: RootState): string[] => state.weather.chatBubbleQueue;
export const selectWeatherButtonVisible = (state: RootState): boolean => state.weather.weatherButtonVisible;
export const selectWeatherAnimations = (state: RootState): string[] => state.weather.weatherAnimations;
export const selectWeatherPromptPriority = (state: RootState): number => state.weather.weatherPromptPriority;
export const selectShouldShowWeatherBubble = (state: RootState): boolean => {
  const weather = state.weather;
  return (
    !weather.todayLogged &&
    !weather.bubbleDismissed &&
    weather.puffletIdle &&
    !weather.higherPriorityPromptActive &&
    weather.weatherPromptPriority === 2
  );
};

export default weatherSlice.reducer;
