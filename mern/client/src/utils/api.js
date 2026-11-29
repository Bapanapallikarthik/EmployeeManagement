const rawApiUrl = (import.meta.env.VITE_API_URL || "").trim().replace(/\/+$/, "");

/**
 * Build a backend API URL.
 * Uses VITE_API_URL in production (e.g., Render URL on Vercel),
 * or falls back to relative paths for local Vite dev proxy.
 */
export function apiUrl(path) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return rawApiUrl ? `${rawApiUrl}${normalizedPath}` : normalizedPath;
}
