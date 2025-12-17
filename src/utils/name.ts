/**
 * Formatting function used for name credentials.
 * This will probably not be used if the user has a profile picture.
 * @param name is the full name which will be formatted.
 * @returns the first and last letter of your full name.
 * @author Rowen Zaal.
 */
export function formatNameCredentials(name: string): string {
    // Regex used for trimming spaces, tabs and other characters.
    const names: string[] = name.trim().split(/\s+/);

    if (names.length === 0) return "";

    const firstLetter: string = names[0][0] ?? "";
    const lastLetter: string = names.length > 1 ? names[names.length - 1][0] : "";
    return (firstLetter + lastLetter).toUpperCase();
}