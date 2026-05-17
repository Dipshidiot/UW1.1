import { customerStreakStateSchema, type CustomerStreakState } from '../models/customer.model';
import { getCustomerStore, nowIso } from './customer-store.service';

export function updateStreak(customerId: string): CustomerStreakState {
  const store = getCustomerStore();
  const state = getStreakState(customerId);

  const next = customerStreakStateSchema.parse({
    ...state,
    status: 'ACTIVE',
    currentStreak: state.currentStreak + 1,
    bestStreak: Math.max(state.bestStreak, state.currentStreak + 1),
    lastActivityAt: nowIso(),
    updatedAt: nowIso(),
  });

  const index = store.streakStates.findIndex((entry) => entry.customerId === customerId);
  store.streakStates[index] = next;
  return next;
}

export function resetStreak(customerId: string): CustomerStreakState {
  const store = getCustomerStore();
  const state = getStreakState(customerId);

  const next = customerStreakStateSchema.parse({
    ...state,
    status: 'RESET',
    currentStreak: 0,
    updatedAt: nowIso(),
  });

  const index = store.streakStates.findIndex((entry) => entry.customerId === customerId);
  store.streakStates[index] = next;
  return next;
}

export function getStreakState(customerId: string): CustomerStreakState {
  const state = getCustomerStore().streakStates.find((entry) => entry.customerId === customerId);
  if (!state) {
    throw new Error('Streak state not found');
  }

  return state;
}
