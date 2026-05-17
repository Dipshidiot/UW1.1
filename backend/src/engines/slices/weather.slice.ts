import { weatherStateSchema, type WeatherState } from '../../models/weather.model';
import { SliceEngine } from '../slice-engine';

export interface WeatherSliceState extends WeatherState {}

export class WeatherSlice extends SliceEngine<WeatherSliceState, Partial<WeatherSliceState>> {
  public readonly sliceName = 'weather';

  protected initialState: WeatherSliceState = {
    logs: [],
    hasLoggedToday: false,
    lastLoggedAt: null,
  };

  public override validate(state: WeatherSliceState): void {
    weatherStateSchema.parse(state);
  }
}

export function createWeatherSlice(): WeatherSlice {
  return new WeatherSlice();
}
