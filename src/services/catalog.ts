import api from "@/src/services/api";
import { IProduct } from "@/src/types/product";
import { AxiosResponse } from "axios";
import { IProductDetail } from "../types/productDetail";

/**
 * * Retrieves all products.
 * @returns an array of products.
 * @author Batuhan Arslan.
 */
export async function getAllProducts(): Promise<IProduct[]> {
    const response: AxiosResponse<IProduct[]> = await api.get<IProduct[]>(`/products`);
    return response.data;
}

/**
 * Retrieves a product by its ID.
 * @param id is the product ID.
 * @returns the product with the given ID or null if not found.
 * @author Batuhan Arslan.
 */
export async function getProductById(id: string): Promise<IProductDetail | null> {
    try {
        const response: AxiosResponse<IProductDetail> = await api.get(`/products/${id}`);
        return response.data;
    } catch (error: any) {
        if (error.response && error.response.status === 404) {
            return null;
        }
        throw error;
    }
}