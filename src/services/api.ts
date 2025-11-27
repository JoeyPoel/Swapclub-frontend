import axios from "axios";
import * as SecureStore from 'expo-secure-store';
import {Platform} from "react-native";

const API_BASE_URL = 'http://145.28.149.244:3002/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000, // 10sec
});

/**
 * Request interceptor which is used to add a Bearer token to the api requests.
 */
api.interceptors.request.use(async (config) => {
    const token = await getTokenFromStorage();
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
export async function setTokenManually(token: string) {
    if (Platform.OS === 'web') {
        localStorage.setItem('authToken', token);
    } else {
        await SecureStore.setItemAsync("authToken", token);
    }
}

//TODO: REMOVE LATER - DEVELOPMENT TESTING ONLY!
// It works by pasting your JWT token in the function.
// The token setter should be moved when login functionality is created.
export async function initDevToken() {
    await setTokenManually("YOUR_TOKEN_HERE");
}

export default api;