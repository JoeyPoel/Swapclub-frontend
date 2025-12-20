import { useCallback, useState } from "react";
import { addCustomerService } from "@/src/services/customer";

export function useAddCustomer() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const addCustomer = useCallback(
        async (customerName: string, email: string, password: string, phoneNumber: string | null) => {
            setLoading(true);
            setError(null);

            try {
                return await addCustomerService({ customerName, email, password, phoneNumber });
            } catch (err: any) {
                const message =
                    err?.response?.data?.message ||
                    err?.message ||
                    "Failed to create account";

                setError(message);
                throw new Error(message);
            } finally {
                setLoading(false);
            }
        },
        []
    );

    return {
        addCustomer,
        loading,
        error,
    };
}
