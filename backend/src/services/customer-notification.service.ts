import { customerNotificationSchema, type CustomerNotification } from '../models/customer.model';
import { generateId, getCustomerStore, nowIso } from './customer-store.service';

export function sendNotification(
  customerId: string,
  input: Pick<CustomerNotification, 'notificationType' | 'title' | 'body'>,
): CustomerNotification {
  const notification = customerNotificationSchema.parse({
    id: generateId('notification'),
    customerId,
    notificationType: input.notificationType,
    title: input.title,
    body: input.body,
    state: 'UNREAD',
    createdAt: nowIso(),
  });

  getCustomerStore().notifications.push(notification);
  return notification;
}

export function markAsRead(customerId: string, notificationId: string): CustomerNotification {
  const store = getCustomerStore();
  const existing = store.notifications.find(
    (entry) => entry.id === notificationId && entry.customerId === customerId,
  );

  if (!existing) {
    throw new Error('Notification not found');
  }

  const next = customerNotificationSchema.parse({ ...existing, state: 'READ' });
  const index = store.notifications.findIndex((entry) => entry.id === notificationId);
  store.notifications[index] = next;
  return next;
}

export function getNotifications(customerId: string): CustomerNotification[] {
  return getCustomerStore().notifications
    .filter((entry) => entry.customerId === customerId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}
