import api, {setTokenManually} from '@/src/services/api'
import {Customer} from "@/src/types/customer";
import {AxiosResponse} from "axios";

export async function loginCustomer(email: string, password: string) {
    const response = await api.post("/auth/loginCustomer", {
        email,
        password,
    });

    const data = response.data;

    if (data.token) {
        await setTokenManually(data.token);
    }

    return data;
}

export const getCustomer = async () => {
    const response: AxiosResponse<Customer> = await api.get<Customer>("/auth/customers/me");
    return response.data;
};