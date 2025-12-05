import api from "@/src/services/api";
import { AxiosResponse } from "axios";
import { IEvent } from "@/src/types/event";

/**
 * Retrieves all events.
 * @returns an array of events.
 * @author Abdullah Dasar
 */
export async function getAllEvents(): Promise<IEvent[]> {
    const response: AxiosResponse<IEvent[]> = await api.get<IEvent[]>("/events");
    return response.data;
}
