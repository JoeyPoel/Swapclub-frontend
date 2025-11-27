import axios, {AxiosInstance, InternalAxiosRequestConfig} from "axios";
import * as SecureStore from 'expo-secure-store';
import {Platform} from "react-native";

//TODO: Deploy backend to get a reachable API Base URL.
const API_BASE_URL: string = 'BACKEND_URL/api';

const api: AxiosInstance = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000, // 10sec
});

/**
 * Request interceptor which is used to add a Bearer token.
 * Bearer token is used for authenticated endpoints.
 */
api.interceptors.request.use(async (config: InternalAxiosRequestConfig): Promise<InternalAxiosRequestConfig> => {
    const token: string | null = await getTokenFromStorage();
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, error => Promise.reject(error));

/**
 * Retrieves the stored auth token from Expo SecureStore.
 */
async function getTokenFromStorage(): Promise<string | null> {
    if (Platform.OS === 'web') {
        return localStorage.getItem('authToken');
    } else {
        return await SecureStore.getItemAsync("authToken");
    }
}

/**
 * Stores the auth token in Expo SecureStore.
 * @param token is the JWT.
 */
export async function setTokenManually(token: string): Promise<void> {
    if (Platform.OS === 'web') {
        localStorage.setItem('authToken', token);
    } else {
        await SecureStore.setItemAsync("authToken", token);
    }
}

//TODO: REMOVE LATER - DEVELOPMENT TESTING ONLY!
// It works by pasting your JWT token in the function.
// The token setter should be moved when login functionality is created.
export async function initDevToken(): Promise<void> {
    await setTokenManually("YOUR_TOKEN_HERE");
}

export default api;