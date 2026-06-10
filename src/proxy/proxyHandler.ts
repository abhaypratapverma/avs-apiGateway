import { Request, Response, NextFunction } from 'express';
import { createProxyMiddleware, Options } from 'http-proxy-middleware';
import { resolveServiceUrl } from '../discovery/serviceResolver.js';
import { services } from '../configs/services.config.js';

export async function proxyHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  const route = req.matchedRoute!;  // guaranteed by routeMatcher

  let targetUrl: string;
  try {
    targetUrl = await resolveServiceUrl(route.service);
  } catch (err: any) {
    res.status(503).json({ error: `Service "${route.service}" is unavailable: ${err.message}` });
    return;
  }

  const svc = services[route.service];

  // Build proxy options
  const proxyOptions: Options = {
    target: targetUrl,
    changeOrigin: true,   // rewrites the Host header to the target

    // Strip the gateway prefix before forwarding
    // /api/orders/123  →  /123  (if stripPrefix is '/api/orders')
    pathRewrite: route.stripPrefix
      ? { [`^${route.stripPrefix}`]: '' }
      : undefined,

    timeout: svc.timeout,
    proxyTimeout: svc.timeout,

    on: {
      // use a different name for the proxy error handler response param to avoid
      // shadowing the outer Express `res` which has `headersSent`.
      error: (err, req, _proxyRes) => {
        console.error(`[Proxy Error] ${route.service}:`, err.message);
        console.log(`[Proxy Error] ${route.service}:`, err.message);
        if (!res.headersSent) {
          res.status(502).json({
            error: 'Bad Gateway',
            service: route.service,
            detail: err.message,
          });
        }
      },
    },
  };

  // createProxyMiddleware returns a handler — call it immediately
  const proxy = createProxyMiddleware(proxyOptions);
  proxy(req, res, next);
}