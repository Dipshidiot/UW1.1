import {
  billLogInputSchema,
  billsStateSchema,
  type BillLog,
  type BillLogInput,
  type BillsState,
} from '../models/bills.model';
import {
  homeStateSchema,
  pointsStateSchema,
  puffletHomeResponseSchema,
  puffletStateSchema,
  type HomeState,
  type PointsState,
  type PuffletHomeResponse,
  type PuffletState,
} from '../models/pufflet.model';
import {
  weatherLogInputSchema,
  weatherStateSchema,
  type WeatherLog,
  type WeatherLogInput,
  type WeatherState,
} from '../models/weather.model';
import { runAnalytics } from '../analytics';
import { runBehavioralRules } from '../behavioral';
import { getEngineState, updateSlice } from '../engines';

export function getPuffletHomeService(): PuffletHomeResponse {
  const state = getEngineState();
  return puffletHomeResponseSchema.parse({
    pufflet: puffletStateSchema.parse(state.pufflet),
    points: pointsStateSchema.parse(state.points),
    home: homeStateSchema.parse(state.home),
  });
}

export function getWeatherStateService(): WeatherState {
  refreshDailyWeatherFlag();
  return weatherStateSchema.parse(getEngineState().weather);
}

export function logWeatherService(input: unknown): WeatherState {
  refreshDailyWeatherFlag();
  const payload: WeatherLogInput = weatherLogInputSchema.parse(input);
  const state = getEngineState();
  const weather = weatherStateSchema.parse(state.weather);
  const points = pointsStateSchema.parse(state.points);
  const pufflet = puffletStateSchema.parse(state.pufflet);
  const home = homeStateSchema.parse(state.home);

  if (weather.hasLoggedToday) {
    return weatherStateSchema.parse(weather);
  }

  const timestamp = payload.timestamp ?? new Date().toISOString();
  const weatherLog: WeatherLog = {
    condition: payload.condition,
    temperature: payload.temperature ?? null,
    feelsLike: payload.feelsLike ?? null,
    windy: payload.windy,
    timestamp,
  };

  weather.logs.push(weatherLog);
  weather.hasLoggedToday = true;
  weather.lastLoggedAt = timestamp;

  points.currentPoints += 10;
  points.lifetimePoints += 10;

  pufflet.mood = payload.condition === 'stormy' ? 'sleepy' : payload.condition === 'sunny' ? 'cheerful' : 'calm';
  pufflet.lastReaction = `Thanks for checking in about ${payload.condition} weather.`;
  home.environmentEffects = {
    ...home.environmentEffects,
    weather: payload.condition,
    windy: payload.windy,
  };

  updateSlice('weather', weather);
  updateSlice('points', points);
  updateSlice('pufflet', pufflet);
  updateSlice('home', home);

  runBehavioralRules({
    source: 'companion.service.logWeather',
    input: {
      consumerEvent: 'weather-log',
      condition: payload.condition,
      windy: payload.windy,
    },
    timestamp,
  });

  runAnalytics({
    source: 'companion.service.logWeather',
    input: {
      consumerEvent: 'weather-log',
      condition: payload.condition,
      windy: payload.windy,
    },
    timestamp,
  });

  return weatherStateSchema.parse(weather);
}

export function getBillsStateService(): BillsState {
  return billsStateSchema.parse(getEngineState().bills);
}

export function logBillService(input: unknown): BillsState {
  const payload: BillLogInput = billLogInputSchema.parse(input);
  const now = payload.timestamp ? new Date(payload.timestamp) : new Date();
  const state = getEngineState();
  const bills = billsStateSchema.parse(state.bills);
  const points = pointsStateSchema.parse(state.points);
  const pufflet = puffletStateSchema.parse(state.pufflet);
  const home = homeStateSchema.parse(state.home);

  const month = now.getMonth() + 1;
  const year = now.getFullYear();
  const monthKey = `${payload.billType}-${year}-${month}`;

  if (bills.monthlyStatus[monthKey]) {
    return billsStateSchema.parse(bills);
  }

  const billLog: BillLog = {
    billType: payload.billType,
    amount: payload.amount ?? null,
    timestamp: now.toISOString(),
    month,
    year,
  };

  bills.billHistory.push(billLog);
  bills.lastLoggedPerBill[payload.billType] = billLog.timestamp;
  bills.monthlyStatus[monthKey] = true;

  points.currentPoints += 15;
  points.lifetimePoints += 15;
  pufflet.mood = 'playful';
  pufflet.lastReaction = `Great job logging your ${payload.billType} bill.`;
  home.environmentEffects = {
    ...home.environmentEffects,
    lastBillLogged: payload.billType,
  };

  updateSlice('bills', bills);
  updateSlice('points', points);
  updateSlice('pufflet', pufflet);
  updateSlice('home', home);

  runBehavioralRules({
    source: 'companion.service.logBill',
    input: {
      consumerEvent: 'bill-log',
      billType: payload.billType,
      amount: payload.amount ?? null,
    },
    timestamp: billLog.timestamp,
  });

  runAnalytics({
    source: 'companion.service.logBill',
    input: {
      consumerEvent: 'bill-log',
      billType: payload.billType,
      amount: payload.amount ?? null,
    },
    timestamp: billLog.timestamp,
  });

  return billsStateSchema.parse(bills);
}

function refreshDailyWeatherFlag(): void {
  const state = getEngineState();
  const weather = weatherStateSchema.parse(state.weather);

  if (!weather.lastLoggedAt) {
    if (weather.hasLoggedToday) {
      updateSlice('weather', { hasLoggedToday: false });
    }
    return;
  }

  const lastLogged = new Date(weather.lastLoggedAt);
  const now = new Date();
  const isSameDay =
    lastLogged.getFullYear() === now.getFullYear() &&
    lastLogged.getMonth() === now.getMonth() &&
    lastLogged.getDate() === now.getDate();

  if (weather.hasLoggedToday !== isSameDay) {
    updateSlice('weather', { hasLoggedToday: isSameDay });
  }
}
