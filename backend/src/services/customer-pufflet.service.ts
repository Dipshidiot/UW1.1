import {
  customerPuffletStateSchema,
  puffletCosmeticsInputSchema,
  puffletEmotionInputSchema,
  puffletProgressionInputSchema,
  puffletShapeInputSchema,
  type CustomerPuffletState,
  type PuffletCosmeticsInput,
  type PuffletEmotionInput,
  type PuffletProgressionInput,
  type PuffletShapeInput,
} from '../models/customer.model';
import { getCustomerStore, nowIso } from './customer-store.service';

export function getPuffletState(customerId: string): CustomerPuffletState {
  const state = getCustomerStore().puffletStates.find((entry) => entry.customerId === customerId);
  if (!state) {
    throw new Error('Pufflet state not found');
  }

  return state;
}

export function updatePuffletShape(customerId: string, input: unknown): CustomerPuffletState {
  const payload: PuffletShapeInput = puffletShapeInputSchema.parse(input);
  return persistPuffletState(customerId, {
    shape: payload.shape,
    lifecycleState: 'EVOLVING',
  });
}

export function updatePuffletCosmetics(customerId: string, input: unknown): CustomerPuffletState {
  const payload: PuffletCosmeticsInput = puffletCosmeticsInputSchema.parse(input);
  return persistPuffletState(customerId, {
    cosmetics: payload.cosmetics,
    lifecycleState: 'REACTING',
  });
}

export function updatePuffletEmotion(customerId: string, input: unknown): CustomerPuffletState {
  const payload: PuffletEmotionInput = puffletEmotionInputSchema.parse(input);
  return persistPuffletState(customerId, {
    emotion: payload.emotion,
    lifecycleState: 'REACTING',
  });
}

export function updatePuffletProgression(customerId: string, input: unknown): CustomerPuffletState {
  const payload: PuffletProgressionInput = puffletProgressionInputSchema.parse(input);
  return persistPuffletState(customerId, {
    progressionLevel: payload.progressionLevel,
    lifecycleState: 'EVOLVING',
  });
}

function persistPuffletState(customerId: string, patch: Partial<CustomerPuffletState>): CustomerPuffletState {
  const store = getCustomerStore();
  const existing = getPuffletState(customerId);

  const next = customerPuffletStateSchema.parse({
    ...existing,
    ...patch,
    updatedAt: nowIso(),
  });

  const index = store.puffletStates.findIndex((entry) => entry.customerId === customerId);
  store.puffletStates[index] = next;
  return next;
}
