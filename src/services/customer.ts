// src/services/customer.service.ts
import api from "@/src/services/api";

export interface AddCustomerPayload {
    customerName: string;
    email: string;
    password: string;
    phoneNumber: string | null;
}

export async function addCustomerService({
                                             customerName,
                                             email,
                                             password,
                                             phoneNumber
                                         }: AddCustomerPayload) {
    const response = await api.post("customer/newAddCustomer", {
        customerName,
        email,
        password,
        phoneNumber
    });

    return response.data;
}
