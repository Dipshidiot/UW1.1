import { pointsStateSchema, type PointsState } from '../../models/pufflet.model';
import { SliceEngine } from '../slice-engine';

export interface PointsSliceState extends PointsState {}

export class PointsSlice extends SliceEngine<PointsSliceState, Partial<PointsSliceState>> {
  public readonly sliceName = 'points';

  protected initialState: PointsSliceState = {
    currentPoints: 0,
    lifetimePoints: 0,
  };

  public override validate(state: PointsSliceState): void {
    pointsStateSchema.parse(state);
  }
}

export function createPointsSlice(): PointsSlice {
  return new PointsSlice();
}
