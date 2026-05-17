import { Router } from 'express';

import { getBillsController, postBillLogController } from '../../controllers/bills.controller';

export const billsRouter = Router();

billsRouter.get('/', getBillsController);
billsRouter.post('/log', postBillLogController);
