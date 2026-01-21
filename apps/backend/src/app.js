import express from 'express';
import cors from 'cors';
import helmet from 'helmet';

import { requestLogger } from './config/logger.js';
import healthRouter from './routes/health.route.js';
import authRouter from './routes/auth.route.js';
import { notFound } from './middlewares/notFound.middleware.js';
import { errorHandler } from './middlewares/error.middleware.js';

const app = express();

// security
app.use(helmet());
app.use(cors());

// body parsing
app.use(express.json());

// logging
app.use(requestLogger);

// routes
app.use('/api/health', healthRouter);
app.use('/api/auth', authRouter);

// error handling
app.use(notFound);
app.use(errorHandler);

export default app;
