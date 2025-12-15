import api, {setTokenManually} from '@/src/services/api'
import {Platform} from "react-native";
import * as SecureStore from "expo-secure-store";
import {Customer} from "@/src/types/customer";
import {AxiosResponse} from "axios";


export async function loginCustomer(email: string, password: string) {
    try {
        const response = await api.post("/auth/loginCustomer", {
            email,
            password,
        });

        const data = response.data;

        if (data.token) {
            await setTokenManually(data.token);
        }

        return data;

    }catch (error: any) {
        throw new Error(error.message || "Login failed");
    }

}

export const logoutCustomer = async () => {
    if (Platform.OS === 'web') {
        localStorage.removeItem("authToken");
    } else {
        await SecureStore.deleteItemAsync("authToken");
    }
}

export const getCustomer = async () => {
    console.log("getCustomer() called!");

    const response: AxiosResponse<Customer> = await api.get<Customer>("/auth/customers/me");

    console.log("Response received:", response);
    console.log("Response data:", response.data);

    return response.data;
};