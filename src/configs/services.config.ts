import { envConfig } from "../env.js";

export interface ServiceDefinition {
  name: string;
  registryKey: string;
  staticUrl?: string;       // used in 'static' strategy
  healthPath: string;
  timeout: number;
}
console.log('Initializing services...monolith',process.env.MONOLITH_BASE_URL);
export const services: Record<string, ServiceDefinition> = {
  auth: {
    name: 'Auth Service',
    registryKey: 'services/auth',
    staticUrl: process.env.AUTH_SERVICE_URL,
    healthPath: '/health',
    timeout: 5000,
  },
  orders: {
    name: 'Order Service',
    registryKey: 'services/orders',
    staticUrl: process.env.ORDER_SERVICE_URL,
    healthPath: '/health',
    timeout: 8000,
  },
  users: {
    name: 'User Service',
    registryKey: 'services/users',
    staticUrl: process.env.USER_SERVICE_URL,
    healthPath: '/health',
    timeout: 5000,
  },
  monolithBase: {
    name: 'Monolith Base',
    registryKey: 'services/monolith',
    staticUrl: envConfig.MONOLITH_BASE_URL,
    healthPath: '/health',
    timeout: 10000,         // monoliths are often slower
  },
};
