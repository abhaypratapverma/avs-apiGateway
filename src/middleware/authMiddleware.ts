import { Request, Response, NextFunction } from 'express';
import { envConfig } from '../env.js';
import jwt from 'jsonwebtoken';

export function authMiddleware(req: Request, res: Response, next: NextFunction): void {
  // routeMatcher already ran, so matchedRoute is guaranteed here
  if (!req.matchedRoute?.auth) {
    next();   // route doesn't need auth, skip
    return;
  }

  const authHeader = req.headers['authorization'];
  if (!authHeader?.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Missing or malformed Authorization header' });
    return;
  }

  const token = authHeader.slice(7);  // strip "Bearer "

  try {
    // jwt.verify throws if invalid or expired
    const payload = jwt.verify(token, envConfig.JWT_SECRET as string);
    // Optionally forward user info to downstream service
    req.headers['x-user'] = JSON.stringify(payload);
    next();
  } catch (err) {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
}