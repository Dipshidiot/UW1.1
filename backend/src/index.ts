import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';

import { initializeAnalytics } from './analytics';
import { initializeBehavioralRules } from './behavioral';
import { initializeEngines } from './engines';
import { initializeExtensibility } from './extensibility';
import { registerRoutes } from './routes';

dotenv.config();

const app = express();
const port = Number(process.env.PORT) || 5000;

app.use(cors());
app.use(express.json());

initializeEngines();
initializeExtensibility();
initializeBehavioralRules();
initializeAnalytics();
registerRoutes(app);

app.listen(port, () => {
  console.log(`UtilitiesWatch Backend listening on port ${port}`);
});