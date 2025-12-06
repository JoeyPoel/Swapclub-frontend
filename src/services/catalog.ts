import api from "@/src/services/api";
import { IProduct } from "@/src/types/product";
import { AxiosResponse } from "axios";
import { Category, Condition, Gender, Size } from "../types/enums";
import { IProductDetail } from "../types/productDetail";

/**
 * * Retrieves all products.
 * @returns an array of products.
 * @author Batuhan Arslan & Joey van der Poel.
 */
export async function getAllProducts(category?: Category, size?: Size, condition?: Condition, gender?: Gender): Promise<IProduct[]> {
    const response: AxiosResponse<IProduct[]> = await api.get<IProduct[]>(`/products`, {
        params: {
            category,
            size,
            condition,
            gender
        }
    });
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
} 2