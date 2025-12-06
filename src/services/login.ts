import api, {setTokenManually} from '@/src/services/api'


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