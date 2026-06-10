import { ServiceDefinition } from './services.config.js';
export interface RouteDefinition {
  path: string;               // incoming path pattern
  service: string;            // key from services.config
  stripPrefix?: string;       // remove /api/auth before forwarding
  methods: string[];
  auth: boolean;              // require JWT validation?
  rateLimit?: {
    windowMs: number;
    max: number;
  };
}

export const routes: RouteDefinition[] = [
  {
    path: '/api/auth/**',
    service: 'auth',
    stripPrefix: '/api/auth',
    methods: ['GET', 'POST'],
    auth: false,              // login/register don't need auth
    rateLimit: { windowMs: 60_000, max: 20 },
  },
  {
    path: '/api/orders/**',
    service: 'orders',
    stripPrefix: '/api/orders',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    auth: true,
  },
  {
    path: '/api/users/**',
    service: 'users',
    stripPrefix: '/api/users',
    methods: ['GET', 'PUT'],
    auth: true,
    rateLimit: { windowMs: 60_000, max: 100 },
  },
  {
    path: '/api/monolithBase/**',
    service: 'monolithBase',
    stripPrefix: '/api/monolithBase',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    auth: false,
  }
];