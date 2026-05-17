import type { Request, Response } from 'express';

import { getPuffletHomeService } from '../services/companion.service';

export function getPuffletHomeController(_request: Request, response: Response): void {
  const payload = getPuffletHomeService();
  response.status(200).json(payload);
}
