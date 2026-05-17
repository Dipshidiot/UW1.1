import { Router } from 'express';

import { getPuffletHomeController } from '../../controllers/pufflet.controller';

export const puffletRouter = Router();

puffletRouter.get('/home', getPuffletHomeController);
