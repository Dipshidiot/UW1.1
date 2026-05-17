export const routes = {
  home: '/',
  onboarding: '/onboarding',
  pufflet: '/pufflet',
  weather: '/weather',
  bills: '/bills',
  cosmetics: '/cosmetics',
  themes: '/themes',
  achievements: '/achievements',
  analyticsDashboard: '/analytics/dashboard',
  analyticsUsage: '/analytics/usage',
  analyticsAnomaly: '/analytics/anomaly',
  analyticsEngagement: '/analytics/engagement',
  analyticsInsights: '/analytics/insights',
};

export type AppRoute = (typeof routes)[keyof typeof routes];
