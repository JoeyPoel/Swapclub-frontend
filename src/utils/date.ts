/**
 * Converts a Date object to a human-readable relative time string.
 * Examples: "Just now", "5 min ago", "2 days ago", or "12/11/2025" for older dates.
 * @param date is the date to be formatted.
 * @author Rowen Zaal.
 */
export function formatTimeAgo(date: Date): string {
    const now: Date = new Date();
    const diffMs: number = now.getTime() - date.getTime();
    const diffDays: number = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const diffHours: number = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMinutes: number = Math.floor(diffMs / (1000 * 60));

    if (diffDays >= 7) return date.toLocaleDateString();
    if (diffDays >= 1) return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`;
    if (diffHours >= 1) return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;
    if (diffMinutes >= 1) return `${diffMinutes} min ago`;
    return "Just now";
}