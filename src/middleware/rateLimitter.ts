import rateLimit, { RateLimitRequestHandler } from 'express-rate-limit';
import { Request, Response, NextFunction } from 'express';

// Cache limiters by route path — we don't want to recreate them on every request
const limiterCache = new Map<string, RateLimitRequestHandler>();

export function rateLimiterMiddleware(req: Request, res: Response, next: NextFunction): void {
  const route = req.matchedRoute;

  if (!route?.rateLimit) {
    next();   // route has no rate limit configured
    return;
  }

  // Get or create the limiter for this route
  if (!limiterCache.has(route.path)) {
    limiterCache.set(route.path, rateLimit({
      windowMs: route.rateLimit.windowMs,
      max: route.rateLimit.max,
      standardHeaders: true,
      legacyHeaders: false,
      message: { error: `Too many requests on ${route.path}. Try again later.` },
    }));
  }

  const limiter = limiterCache.get(route.path)!;
  limiter(req, res, next);
}