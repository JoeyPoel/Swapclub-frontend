import { AxiosResponse } from "axios";
import { ILikedProduct } from "../types/like";
import api from "./api";

/**
 * Toggles the like status of a product.
 * @param productId The ID of the product to like/unlike.
 */
export async function toggleLike(productId: string): Promise<void> {
    await api.post(`/likes/${productId}/like`);
}

/**
 * Retrieves the products liked by a specific customer.
 * @param customerId The ID of the customer.
 * @returns An array of liked products.
 */
export async function getLikedProducts(customerId: string): Promise<ILikedProduct[]> {
    const response: AxiosResponse<ILikedProduct[]> = await api.get(`/likes/customers/${customerId}/likes`);
    return response.data;
}
