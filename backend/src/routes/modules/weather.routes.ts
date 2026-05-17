import { Router } from 'express';

import { getWeatherController, postWeatherLogController } from '../../controllers/weather.controller';

export const weatherRouter = Router();

weatherRouter.get('/', getWeatherController);
weatherRouter.post('/log', postWeatherLogController);
