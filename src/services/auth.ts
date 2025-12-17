import {AxiosResponse} from "axios";
import {Me} from "@/src/types/customer";
import api from "@/src/services/api";

export const getMe = async (): Promise<Me | null> => {
    const response: AxiosResponse<Me | null> = await api.get<Me | null>("/auth/me");
    return response.data;
};