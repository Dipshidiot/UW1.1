import { homeStateSchema, type HomeState } from '../../models/pufflet.model';
import { SliceEngine } from '../slice-engine';

export interface HomeSliceState extends HomeState {}

export class HomeSlice extends SliceEngine<HomeSliceState, Partial<HomeSliceState>> {
  public readonly sliceName = 'home';

  protected initialState: HomeSliceState = {
    environmentEffects: {},
    seasonalState: 'neutral',
  };

  public override validate(state: HomeSliceState): void {
    homeStateSchema.parse(state);
  }
}

export function createHomeSlice(): HomeSlice {
  return new HomeSlice();
}
