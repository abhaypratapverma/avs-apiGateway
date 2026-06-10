import { services } from '../configs/services.config.js';

// This is your "strategy" type.
// Tomorrow you swap staticResolver for consulResolver or k8sResolver.
type DiscoveryStrategy = (serviceKey: string) => Promise<string>;

// --- Strategy 1: Static (current) ---
// Just reads from services.config → staticUrl
// Perfect for dev and early prod
const staticResolver: DiscoveryStrategy = async (serviceKey) => {
  const svc = services[serviceKey];
  if (!svc) throw new Error(`Unknown service: "${serviceKey}"`);
  if (!svc.staticUrl) throw new Error(`No staticUrl configured for "${serviceKey}". Set ${serviceKey.toUpperCase()}_SERVICE_URL in .env`);
  console.log(`[ServiceResolver] Resolved "${serviceKey}" to ${svc.staticUrl} using static strategy`);
  return svc.staticUrl;
};

// --- Strategy 2: Consul (future, ~10 lines to enable) ---
// Uncomment when you add Consul to your infrastructure
// import Consul from 'consul';
// const consul = new Consul();
// const consulResolver: DiscoveryStrategy = async (serviceKey) => {
//   const svc = services[serviceKey];
//   const result = await consul.health.service({ service: svc.registryKey, passing: true });
//   if (!result.length) throw new Error(`No healthy instances of "${serviceKey}"`);
//   const instance = result[Math.floor(Math.random() * result.length)]; // random = basic LB
//   return `http://${instance.Service.Address}:${instance.Service.Port}`;
// };

// --- Strategy 3: Kubernetes DNS (future, literally 1 line) ---
// K8s gives every service a DNS name: <service-name>.<namespace>.svc.cluster.local
// const k8sResolver: DiscoveryStrategy = async (serviceKey) => {
//   const svc = services[serviceKey];
//   return `http://${svc.registryKey}.svc.cluster.local`;  // e.g. services/auth → services/auth.svc.cluster.local
// };

// 👇 THIS is the only line you change when migrating strategies
const activeResolver: DiscoveryStrategy = staticResolver;

export async function resolveServiceUrl(serviceKey: string): Promise<string> {
  return activeResolver(serviceKey);
}