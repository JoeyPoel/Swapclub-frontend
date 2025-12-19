/**
 * Type definition representing the structure of an event returned by the API.
 * @author Abdullah Dasar
 */
export interface IEvent {
    id: string;
    title: string;
    aboutText?: string | null;
    startTime: string;
    endTime: string;
    location: string;
    imageUrl: string;
    mapsUrl?: string | null;
    registrationUrl?: string | null;
}
