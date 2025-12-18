// src/services/customer.service.ts
import api from "@/src/services/api";

export interface AddCustomerPayload {
    name: string;
    email: string;
    password: string;
}

export async function addCustomerService({
                                             name,
                                             email,
                                             password,
                                         }: AddCustomerPayload) {
    const response = await api.post("customer/addCustomer", {
        name,
        email,
        password,
    });

    return response.data;
}
