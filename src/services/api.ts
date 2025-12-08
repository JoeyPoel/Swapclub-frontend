import axios, { AxiosInstance, InternalAxiosRequestConfig } from "axios";
import * as SecureStore from 'expo-secure-store';
import { Platform } from "react-native";

/**
 * Generic interface with the basic structure of an api response.
 */
export interface HTTPResponse<T> {
    data: T[]
}

let envUrl = process.env.EXPO_PUBLIC_API_URL;
if (envUrl && !envUrl.includes('/api')) {
    envUrl = `${envUrl}/api`;
}
const API_BASE_URL: string = envUrl || `https://swapclubbackend-latest.onrender.com/api`;
console.log("Loaded API URL:", API_BASE_URL);

const api: AxiosInstance = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 15000, // 15sec
});

/**
 * Request interceptor which is used to add a Bearer token.
 * Bearer token is used for authenticated endpoints.
 * @author Rowen Zaal.
 */
api.interceptors.request.use(async (config: InternalAxiosRequestConfig): Promise<InternalAxiosRequestConfig> => {
    // console.log(`Making request to: ${config.baseURL}${config.url}`, config.params || '');
    const token: string | null = await getTokenFromStorage();
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, error => Promise.reject(error));

/**
 * Response interceptor which is used for error handling.
 * @author Rowen Zaal.
 */
api.interceptors.response.use(
    (response) => response,

    (error) => {
        // Case 1: Server replied with JSON error structure.
        if (error.response && error.response.data?.error) {
            return Promise.reject(new Error(error.response.data.error));
        }

        // Case 2: Request was made, no response.
        if (error.request) {
            return Promise.reject(new Error("Network error — server unreachable"));
        }

        // Case 3: Something unexpected.
        return Promise.reject(new Error("Unexpected client error"));
    }
)

/**
 * Retrieves the stored auth token from Expo SecureStore.
 * @author Rowen Zaal.
 */
export async function getTokenFromStorage(): Promise<string | null> {
    if (Platform.OS === 'web') {
        return localStorage.getItem('authToken');
    } else {
        return await SecureStore.getItemAsync("authToken");
    }
}

/**
 * Stores the auth token in Expo SecureStore.
 * @param token is the JWT.
 * @author Rowen Zaal.
 */
export async function setTokenManually(token: string): Promise<void> {
    if (Platform.OS === 'web') {
        localStorage.setItem('authToken', token);
    } else {
        await SecureStore.setItemAsync("authToken", token);
    }
}

//TODO: REMOVE LATER - DEVELOPMENT TESTING ONLY!
// It works by pasting your JWT token in the .env.
// This token setter should be called when login functionality is created.
// export async function initDevToken(): Promise<void> {
//     const token: string | undefined = process.env.EXPO_PUBLIC_DEV_TOKEN
//     if (token) await setTokenManually(token);
// }

export default api;