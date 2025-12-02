/**
 * In this folder we will implement the logic to be able to send requests to the backend.
 */

import axios from "axios";

const API_URL = process.env.EXPO_PUBLIC_API_URL;

export const getWalletPointsById = async (id: string) => {
    const response = await axios.get(`${API_URL}/api/wallet/${id}/points`);
    console.log("Loaded API URL:", process.env.EXPO_PUBLIC_API_URL);

    return response.data.points;
}