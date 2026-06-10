import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { routeMatcher } from './middleware/routeMatcher.js';
import { authMiddleware } from './middleware/authMiddleware.js';
import { rateLimiterMiddleware } from './middleware/rateLimitter.js';
import { proxyHandler } from './proxy/proxyHandler.js';

const app = express();

// Global middleware
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

// Health check — before the gateway pipeline so it never proxies this
app.get('/health', (_, res) => {
  res.status(200).json({ status: 'Gateway is UP' });
});

// Gateway pipeline — ORDER MATTERS
// Each step either calls next() or terminates the request
app.use(
  routeMatcher,         // 1. find matching route → attaches req.matchedRoute
  rateLimiterMiddleware, // 2. check rate limits
  // authMiddleware,        // 3. validate JWT if required
  proxyHandler,          // 4. forward to service
);

export default app;