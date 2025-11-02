import express from 'express';
import quotesController from './controllers/quotesController.js';
import averageController from './controllers/averageController.js';
import slippageController from './controllers/slippageController.js';

const app = express();
app.use(express.json());

// Routes
app.get('/quotes', quotesController);
app.get('/average', averageController);
app.get('/slippage', slippageController);

app.get('/health', (_, res) => res.json({ status: 'ok', uptime: process.uptime() }));

export default app;
