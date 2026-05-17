import React, { Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

import { deriveOnboardingComplete } from '../engines/state-engine';
import { selectUser } from '../state/slices/user.slice';
import { useAppSelector } from '../state/store';
import { routes } from './routes';

const PuffletHomeScreen = React.lazy(async () => import('../screens/PuffletHomeScreen').then((module) => ({ default: module.PuffletHomeScreen })));
const BillsScreen = React.lazy(async () => import('../screens/BillsScreen').then((module) => ({ default: module.BillsScreen })));
const OnboardingScreen = React.lazy(async () => import('../screens/OnboardingScreen').then((module) => ({ default: module.OnboardingScreen })));
const DashboardScreen = React.lazy(async () => import('../screens/DashboardScreen').then((module) => ({ default: module.DashboardScreen })));
const UsageScreen = React.lazy(async () => import('../screens/UsageScreen').then((module) => ({ default: module.UsageScreen })));
const AnomalyScreen = React.lazy(async () => import('../screens/AnomalyScreen').then((module) => ({ default: module.AnomalyScreen })));
const EngagementScreen = React.lazy(async () => import('../screens/EngagementScreen').then((module) => ({ default: module.EngagementScreen })));
const InsightsScreen = React.lazy(async () => import('../screens/InsightsScreen').then((module) => ({ default: module.InsightsScreen })));
const CosmeticsShop = React.lazy(async () => import('../screens/CosmeticsShop').then((module) => ({ default: module.CosmeticsShop })));
const ThemesShop = React.lazy(async () => import('../screens/ThemesShop').then((module) => ({ default: module.ThemesShop })));
const AchievementsScreen = React.lazy(async () => import('../screens/AchievementsScreen').then((module) => ({ default: module.AchievementsScreen })));

export function AppNavigationContainer(): React.JSX.Element {
  const user = useAppSelector(selectUser);
  const onboardingComplete = deriveOnboardingComplete(user?.onboardingComplete);

  return (
    <Suspense fallback={<div style={{ padding: 20 }}>Loading screen...</div>}>
      <Routes>
        <Route path={routes.home} element={<Navigate to={onboardingComplete ? routes.pufflet : routes.onboarding} replace />} />
        <Route path={routes.onboarding} element={onboardingComplete ? <Navigate to={routes.pufflet} replace /> : <OnboardingScreen />} />
        <Route path={routes.pufflet} element={onboardingComplete ? <PuffletHomeScreen /> : <Navigate to={routes.onboarding} replace />} />
        <Route path={routes.weather} element={<Navigate to={routes.pufflet} replace />} />
        <Route path={routes.bills} element={onboardingComplete ? <BillsScreen /> : <Navigate to={routes.onboarding} replace />} />
        <Route path={routes.cosmetics} element={onboardingComplete ? <CosmeticsShop /> : <Navigate to={routes.onboarding} replace />} />
        <Route path={routes.themes} element={onboardingComplete ? <ThemesShop /> : <Navigate to={routes.onboarding} replace />} />
        <Route path={routes.achievements} element={onboardingComplete ? <AchievementsScreen /> : <Navigate to={routes.onboarding} replace />} />

        <Route path={routes.analyticsDashboard} element={onboardingComplete ? <DashboardScreen /> : <Navigate to={routes.onboarding} replace />} />
        <Route path={routes.analyticsUsage} element={onboardingComplete ? <UsageScreen /> : <Navigate to={routes.onboarding} replace />} />
        <Route path={routes.analyticsAnomaly} element={onboardingComplete ? <AnomalyScreen /> : <Navigate to={routes.onboarding} replace />} />
        <Route path={routes.analyticsEngagement} element={onboardingComplete ? <EngagementScreen /> : <Navigate to={routes.onboarding} replace />} />
        <Route path={routes.analyticsInsights} element={onboardingComplete ? <InsightsScreen /> : <Navigate to={routes.onboarding} replace />} />

        <Route path="/dashboard" element={<Navigate to={routes.analyticsDashboard} replace />} />
        <Route path="/usage" element={<Navigate to={routes.analyticsUsage} replace />} />
        <Route path="/anomaly" element={<Navigate to={routes.analyticsAnomaly} replace />} />
        <Route path="/engagement" element={<Navigate to={routes.analyticsEngagement} replace />} />
        <Route path="/insights" element={<Navigate to={routes.analyticsInsights} replace />} />
      </Routes>
    </Suspense>
  );
}
