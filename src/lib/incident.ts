/**
 * The system in the opening scene: a small simulated copy of the kind of stack
 * Vesperyn watches. Findings are scripted examples, and the page says so.
 */
export type Service = {
  id: string;
  name: string;
  /** Where the pillar stands on the floor, in percent. */
  at: [number, number];
  /** Pillar height in rem. */
  height: number;
  cause: string;
  evidence: [string, string, string, string];
};

export const SERVICES: Service[] = [
  {
    id: "gateway",
    name: "API Gateway",
    at: [10, 34],
    height: 4,
    cause: "Rate limit set below normal traffic",
    evidence: ["429 responses from the gateway", "Request rate flat, rejections up", "Spans end at the gateway", "Limit changed in the last release"],
  },
  {
    id: "checkout",
    name: "Checkout API",
    at: [30, 62],
    height: 3,
    cause: "Retry storm after a release",
    evidence: ["The same request logged five times", "Traffic up with no new users", "Spans show repeated retries", "Retry policy changed one hour ago"],
  },
  {
    id: "payment",
    name: "Payment Service",
    at: [58, 70],
    height: 5.5,
    cause: "Database connection pool exhausted",
    evidence: ["Timeouts waiting for a connection", "Pool use 98% against a 41% baseline", "Time is spent before the query runs", "Pool size lowered in the last release"],
  },
  {
    id: "postgres",
    name: "PostgreSQL",
    at: [88, 90],
    height: 2.8,
    cause: "A slow query is holding locks",
    evidence: ["Lock wait warnings", "Query time up twelve times", "Spans stall inside the database", "A migration ran this morning"],
  },
  {
    id: "redis",
    name: "Redis",
    at: [52, 20],
    height: 2.5,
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
