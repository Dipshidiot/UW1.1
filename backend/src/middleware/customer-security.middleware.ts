import type { NextFunction, Request, Response } from 'express';
import rateLimit from 'express-rate-limit';

type AuditRecord = {
  at: string;
  ip: string;
  method: string;
  path: string;
  customerId: string | null;
};

const ipHits = new Map<string, number[]>();
const maxHits = 200;
const windowMs = 60 * 1000;

const auditRecords: AuditRecord[] = [];

export const customerRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many customer API requests' },
});

export function customerIpThrottle(request: Request, response: Response, next: NextFunction): void {
  const ip = request.ip || request.socket.remoteAddress || 'unknown-ip';
  const now = Date.now();
  const hits = ipHits.get(ip) || [];
  const recentHits = hits.filter((hit) => now - hit <= windowMs);

  if (recentHits.length >= maxHits) {
    response.status(429).json({ error: 'IP throttled' });
    return;
  }

  recentHits.push(now);
  ipHits.set(ip, recentHits);
  next();
}

export function customerAuditLog(request: Request, _response: Response, next: NextFunction): void {
  const record: AuditRecord = {
    at: new Date().toISOString(),
    ip: request.ip || request.socket.remoteAddress || 'unknown-ip',
    method: request.method,
    path: request.originalUrl,
    customerId: request.customerId || null,
  };

  auditRecords.push(record);
  if (auditRecords.length > 5000) {
    auditRecords.splice(0, 1000);
  }

  next();
}

export function getCustomerAuditRecords(): AuditRecord[] {
  return [...auditRecords];
}
