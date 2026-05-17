import { configureStore } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';

import achievementsReducer from './slices/achievements.slice';
import anomalyReducer from './slices/anomaly.slice';
import billsReducer from './slices/bills.slice';
import cosmeticsReducer from './slices/cosmetics.slice';
import engagementReducer from './slices/engagement.slice';
import homeReducer from './slices/home.slice';
import insightsReducer from './slices/insights.slice';
import puffletReducer from './slices/pufflet.slice';
import shapesReducer from './slices/shapes.slice';
import themesReducer from './slices/themes.slice';
import usageReducer from './slices/usage.slice';
import userReducer from './slices/user.slice';
import weatherReducer from './slices/weather.slice';

export const store = configureStore({
  reducer: {
    user: userReducer,
    pufflet: puffletReducer,
    weather: weatherReducer,
    bills: billsReducer,
    usage: usageReducer,
    anomaly: anomalyReducer,
    engagement: engagementReducer,
    insights: insightsReducer,
    cosmetics: cosmeticsReducer,
    achievements: achievementsReducer,
    shapes: shapesReducer,
    themes: themesReducer,
    home: homeReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
