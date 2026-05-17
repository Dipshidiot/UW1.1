import type { Express } from 'express';

import { anomalyRouter } from './modules/anomaly.routes';
import { billsRouter } from './modules/bills.routes';
import { buyerRouter } from './modules/buyer.routes';
import { customerRouter } from './modules/customer.routes';
import { engagementRouter } from './modules/engagement.routes';
import { healthRouter } from './modules/health.routes';
import { insightsRouter } from './modules/insights.routes';
import { puffletRouter } from './modules/pufflet.routes';
import { usageRouter } from './modules/usage.routes';
import { weatherRouter } from './modules/weather.routes';

export function registerRoutes(app: Express): void {
  app.use('/health', healthRouter);
  app.use('/pufflet', puffletRouter);
  app.use('/weather', weatherRouter);
  app.use('/bills', billsRouter);
  app.use('/buyer', buyerRouter);
  app.use('/customer', customerRouter);
  app.use('/usage', usageRouter);
  app.use('/anomaly', anomalyRouter);
  app.use('/engagement', engagementRouter);
  app.use('/insights', insightsRouter);
}