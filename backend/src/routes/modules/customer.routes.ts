import { Router } from 'express';

import {
  deleteCustomerController,
  getCustomerPreferencesController,
  getCustomerProfileController,
  loginCustomerController,
  registerCustomerController,
  updateCustomerPreferencesController,
  updateCustomerProfileController,
} from '../../controllers/customer.controller';
import {
  addCustomerUtilityController,
  deleteCustomerUtilityController,
  getCustomerUtilityController,
  updateCustomerUtilityController,
} from '../../controllers/customer-utility.controller';
import {
  getCustomerBillingController,
  getCustomerBillingSummaryController,
  postCustomerBillingController,
} from '../../controllers/customer-billing.controller';
import {
  getCustomerUsageController,
  getCustomerUsageSummaryController,
  postCustomerUsageController,
} from '../../controllers/customer-usage.controller';
import {
  getCustomerInsightHistoryController,
  getCustomerInsightsController,
} from '../../controllers/customer-insights.controller';
import {
  getCustomerNotificationsController,
  markCustomerNotificationAsReadController,
} from '../../controllers/customer-notification.controller';
import {
  getCustomerPuffletController,
  updateCustomerPuffletCosmeticsController,
  updateCustomerPuffletEmotionController,
  updateCustomerPuffletProgressionController,
  updateCustomerPuffletShapeController,
} from '../../controllers/customer-pufflet.controller';
import { getCustomerDashboardSummaryController } from '../../controllers/customer-dashboard.controller';
import { authenticateCustomerRequest } from '../../middleware/customer-auth.middleware';
import { customerAuditLog, customerIpThrottle, customerRateLimiter } from '../../middleware/customer-security.middleware';

export const customerRouter = Router();

customerRouter.use(customerRateLimiter);
customerRouter.use(customerIpThrottle);
customerRouter.use(customerAuditLog);

customerRouter.post('/register', registerCustomerController);
customerRouter.post('/login', loginCustomerController);

customerRouter.use(authenticateCustomerRequest);

customerRouter.get('/profile', getCustomerProfileController);
customerRouter.put('/profile', updateCustomerProfileController);
customerRouter.delete('/profile', deleteCustomerController);

customerRouter.get('/preferences', getCustomerPreferencesController);
customerRouter.put('/preferences', updateCustomerPreferencesController);

customerRouter.post('/utility', addCustomerUtilityController);
customerRouter.put('/utility/:id', updateCustomerUtilityController);
customerRouter.delete('/utility/:id', deleteCustomerUtilityController);
customerRouter.get('/utility', getCustomerUtilityController);

customerRouter.post('/billing', postCustomerBillingController);
customerRouter.get('/billing', getCustomerBillingController);
customerRouter.get('/billing/summary', getCustomerBillingSummaryController);

customerRouter.post('/usage', postCustomerUsageController);
customerRouter.get('/usage', getCustomerUsageController);
customerRouter.get('/usage/summary', getCustomerUsageSummaryController);

customerRouter.get('/insights', getCustomerInsightsController);
customerRouter.get('/insights/history', getCustomerInsightHistoryController);

customerRouter.get('/notifications', getCustomerNotificationsController);
customerRouter.put('/notifications/:id/read', markCustomerNotificationAsReadController);

customerRouter.get('/pufflet', getCustomerPuffletController);
customerRouter.put('/pufflet/shape', updateCustomerPuffletShapeController);
customerRouter.put('/pufflet/cosmetics', updateCustomerPuffletCosmeticsController);
customerRouter.put('/pufflet/emotion', updateCustomerPuffletEmotionController);
customerRouter.put('/pufflet/progression', updateCustomerPuffletProgressionController);

customerRouter.get('/dashboard/summary', getCustomerDashboardSummaryController);
