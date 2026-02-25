/**
 * Format a timestamp as relative time (e.g. "hace 5m")
 * Takes a reference time to avoid calling Date.now() during render
 */
export function formatRelativeTime(timestamp: string, referenceTime: number): string {
  const diff = referenceTime - new Date(timestamp).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "ahora";
  if (mins < 60) return `hace ${mins}m`;
  const hours = Math.floor(mins / 60);
  return `hace ${hours}h`;
}
