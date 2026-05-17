import { AppDispatch } from '../state/store';
import { selectWeather } from '../state/slices/weather.slice';
import { unlockAchievement, addProgress } from '../state/slices/achievements.slice';
import { unlockCosmetic } from '../state/slices/cosmetics.slice';
import { RootState } from '../state/store';

/**
 * Pufflet Mood Engine
 * Computes mood based on weather logs, bills logs, and general activity
 */

export type PuffletMood = 'happy' | 'excited' | 'calm' | 'lazy';

export function computePuffletMood(state: RootState, weatherCondition?: string): PuffletMood {
  const weather = state.weather.data;
  const hasLoggedToday = weather?.hasLoggedToday ?? false;
  const currentPoints = state.pufflet.data?.points.currentPoints ?? 0;

  // Happy if just logged weather and got points
  if (hasLoggedToday && currentPoints > 0) {
    if (weatherCondition === 'sunny' || weatherCondition === 'clear') {
      return 'happy';
    }
    return 'excited';
  }

  // Calm if has logged before but not today
  if (!hasLoggedToday && currentPoints > 0) {
    return 'calm';
  }

  // Default calm
  return 'calm';
}

/**
 * Process weather log and dispatch reward effects
 */
export function handleWeatherLogged(dispatch: AppDispatch, getState: () => RootState) {
  const state = getState();
  const pointsEarned = 10; // Base reward for weather

  // Check if sunny weather (bonus)
  const weather = state.weather.data;
  const isSunny = weather?.logs[0]?.condition === 'sunny';

  // Unlock achievement: first weather log
  dispatch(
    unlockAchievement('first-weather'),
  );

  // Progress week streak
  dispatch(addProgress({ achievementId: 'week_streak_tracker', amount: 1 }));

  // Random cosmetic unlock on logging (for encouragement)
  if (Math.random() < 0.3) {
    const randomCosmetics = ['hat-tophat', 'accessory-bowtie', 'effect-sparkle'];
    const randomIdx = Math.floor(Math.random() * randomCosmetics.length);
    dispatch(unlockCosmetic(randomCosmetics[randomIdx]));
  }
}

/**
 * Process bill log and dispatch reward effects
 */
export function handleBillLogged(dispatch: AppDispatch, getState: () => RootState) {
  const state = getState();
  const pointsEarned = 15; // Higher reward for bills

  // Unlock achievement: first bill log
  dispatch(
    unlockAchievement('first-bill'),
  );

  // Progress bill achievement
  dispatch(addProgress({ achievementId: 'bill_logger', amount: 1 }));

  // Higher chance of cosmetic unlock for bills
  if (Math.random() < 0.5) {
    const randomCosmetics = ['hat-crown', 'accessory-scarf', 'effect-glow'];
    const randomIdx = Math.floor(Math.random() * randomCosmetics.length);
    dispatch(unlockCosmetic(randomCosmetics[randomIdx]));
  }
}
