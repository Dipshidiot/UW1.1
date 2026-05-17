import { puffletStateSchema, type PuffletState } from '../../models/pufflet.model';
import { SliceEngine } from '../slice-engine';

export interface PuffletSliceState extends PuffletState {}

export class PuffletSlice extends SliceEngine<PuffletSliceState, Partial<PuffletSliceState>> {
  public readonly sliceName = 'pufflet';

  protected initialState: PuffletSliceState = {
    id: 'pufflet-1',
    name: 'Pufflet',
    mood: 'calm',
    memory: {},
    lastReaction: 'Ready to support you today.',
  };

  public override validate(state: PuffletSliceState): void {
    puffletStateSchema.parse(state);
  }
}

export function createPuffletSlice(): PuffletSlice {
  return new PuffletSlice();
}
