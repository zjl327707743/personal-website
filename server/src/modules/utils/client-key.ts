/**
 * Minimal request interface for extracting client IP.
 * Compatible with Express Request after trust-proxy is set.
 */
interface RequestLike {
  ip?: string;
  socket?: { remoteAddress?: string };
}

/**
 * Extract a rate-limit key from the request IP.
 * Uses Express-resolved req.ip (which respects trust proxy settings).
 */
export function clientKey(req: RequestLike): string {
  return (req.ip ?? req.socket?.remoteAddress ?? "unknown").replace(/[^a-zA-Z0-9:._-]/g, "").slice(0, 80) || "unknown";
}
