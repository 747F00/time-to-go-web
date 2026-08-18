/**
 * Convert a duration given in seconds into a whole-minute label.
 * The backend returns all durations as seconds, so the UI should convert
 * to minutes only at display time and keep the "분" label explicit.
 */
export function formatDurationMinutes(durationInSeconds: number): string {
  if (!Number.isFinite(durationInSeconds) || durationInSeconds <= 0) {
    return "0분";
  }
  const minutes = Math.ceil(durationInSeconds / 60);
  return `${minutes}분`;
}
