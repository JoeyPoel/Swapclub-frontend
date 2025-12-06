/**
 * Type definition representing the structure of an event returned by the API.
 * @author Abdullah Dasar
 */
export interface IEvent {
    id: string;
    title: string;
    description?: string | null;
    startTime: string;
    endTime: string;
    location: string;
    imageUrl: string;
}
