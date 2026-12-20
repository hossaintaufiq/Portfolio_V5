/**
 * The system in the opening scene: a small simulated copy of the kind of stack
 * Vesperyn watches. Findings are scripted examples, and the page says so.
 */
export type Service = {
  id: string;
  name: string;
  /** Position in the 3D scene. */
  at: [number, number, number];
  /** Position used when 3D is unavailable, in percent. */
  flat: [number, number];
  cause: string;
  evidence: [string, string, string, string];
};

export const SERVICES: Service[] = [
  {
    id: "gateway",
    name: "API Gateway",
    at: [-2.7, -1.1, 0.6],
    flat: [14, 68],
    cause: "Rate limit set below normal traffic",
    evidence: ["429 responses from the gateway", "Request rate flat, rejections up", "Spans end at the gateway", "Limit changed in the last release"],
  },
  {
    id: "checkout",
    name: "Checkout API",
    at: [-0.9, -1.45, 1.7],
    flat: [36, 82],
    cause: "Retry storm after a release",
    evidence: ["The same request logged five times", "Traffic up with no new users", "Spans show repeated retries", "Retry policy changed one hour ago"],
  },
  {
    id: "payment",
    name: "Payment Service",
    at: [1.1, -1.25, 1.2],
    flat: [62, 74],
    cause: "Database connection pool exhausted",
    evidence: ["Timeouts waiting for a connection", "Pool use 98% against a 41% baseline", "Time is spent before the query runs", "Pool size lowered in the last release"],
  },
  {
    id: "postgres",
    name: "PostgreSQL",
    at: [2.95, -0.85, -1],
    flat: [82, 58],
    cause: "A slow query is holding locks",
    evidence: ["Lock wait warnings", "Query time up twelve times", "Spans stall inside the database", "A migration ran this morning"],
  },
  {
    id: "redis",
    name: "Redis",
    at: [0.2, -0.9, -1.9],
    flat: [50, 56],
    cause: "Cache full and evicting live keys",
    evidence: ["Eviction notices", "Hit rate down from 96% to 40%", "More reads reach the database", "New key with no expiry shipped"],
  },
];

/** Requests flow from the first id to the second. */
export const CALLS: [string, string][] = [
  ["gateway", "checkout"],
  ["checkout", "payment"],
  ["payment", "postgres"],
  ["checkout", "redis"],
];

export const SOURCES = ["logs", "metrics", "traces", "deploys"];

/** Every service that depends, directly or not, on the broken one. */
export function affected(id: string): string[] {
  const callers = CALLS.filter(([, to]) => to === id).map(([from]) => from);
  return [...new Set(callers.flatMap((c) => [c, ...affected(c)]))];
}
