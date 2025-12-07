import api from '@/src/services/api'


export const getWalletPointsById = async (id: string) => {
    const response = await api.get(`/wallet/${id}/points`);
    console.log("Loaded API URL:", process.env.EXPO_PUBLIC_API_URL);

    return response.data.points;
}

export const getWalletPointsForLoggedInCustomer = async () => {

        const response = await api.get("/wallet/me"); // backend haalt id uit token
        return response.data.points;

};