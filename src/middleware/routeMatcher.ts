import { Request, Response, NextFunction } from 'express';
import { routes, RouteDefinition } from '../configs/routes.config.js';

// Extend Express's Request type so we can attach matchedRoute to it
declare global {
  namespace Express {
    interface Request {
      matchedRoute?: RouteDefinition;
    }
  }
}

// Convert '/api/auth/**' glob pattern to a regex
// ** means "anything including slashes"
function globToRegex(pattern: string): RegExp {
  const escaped = pattern
    .replace(/[.+^${}()|[\]\\]/g, '\\$&')  // escape regex specials
    .replace(/\*\*/g, '.*')                  // ** → match anything
    .replace(/\*/g, '[^/]*');                // * → match within segment
  return new RegExp(`^${escaped}$`);
}

export function routeMatcher(req: Request, res: Response, next: NextFunction): void {
  const matchedRoute = routes.find(route => {
    const methodAllowed = route.methods.includes(req.method);
    const pathMatches = globToRegex(route.path).test(req.path);
    console.log(`[RouteMatcher] Checking route ${route.path} against ${req.path} → methodAllowed: ${methodAllowed}, pathMatches: ${pathMatches}`);
    return methodAllowed && pathMatches;
  });

  if (!matchedRoute) {
    console.log(`[RouteMatcher] No route found for ${req.path} with method ${req.method}`);
    res.status(404).json({ error: 'No route found for this path and method' });
    return;
  }

  // Attach to request — every middleware after this can read req.matchedRoute
  req.matchedRoute = matchedRoute;
  next();
}