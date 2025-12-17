import {AxiosResponse} from "axios";
import {Me} from "@/src/types/customer";
import api from "@/src/services/api";

let onUnauthorized: (() => void) | null = null;

export const registerUnauthorizedHandler = (cb: () => void) => {
    onUnauthorized = cb;
};

export const triggerUnauthorized = () => {
    onUnauthorized?.();
};

/**
 * Retrieve the id of the customer by JWT.
 * @author Rowen Zaal.
 */
export const getMe = async (): Promise<Me | null> => {
    const response: AxiosResponse<Me | null> = await api.get<Me | null>("/auth/me");
    return response.data;
};