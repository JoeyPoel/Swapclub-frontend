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
export interface ProductFilters {
    category?: Category;
    size?: Size;
    condition?: Condition;
    gender?: Gender;
    colors?: string[];
    brands?: string[];
    subCategories?: string[];
    minPrice?: number;
    maxPrice?: number;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
}

/**
 * * Retrieves all products.
 * @returns an array of products.
 * @author Batuhan Arslan & Joey van der Poel.
 */
export async function getAllProducts(filters: ProductFilters = {}): Promise<IProduct[]> {
    const response: AxiosResponse<IProduct[]> = await api.get<IProduct[]>(`/products`, {
        params: filters,
        paramsSerializer: (params) => {
            const searchParams = new URLSearchParams();
            Object.entries(params).forEach(([key, value]) => {
                let paramKey = key;
                // Map plural keys to singular API keys
                if (key === 'colors') paramKey = 'color';
                if (key === 'brands') paramKey = 'brand';
                if (key === 'subCategories') paramKey = 'subcategory';
                if (key === 'minPrice') paramKey = 'pointsMin';
                if (key === 'maxPrice') paramKey = 'pointsMax';

                if (Array.isArray(value)) {
                    value.forEach(val => searchParams.append(paramKey, val));
                } else if (value !== undefined && value !== null && value !== '') {
                    searchParams.append(paramKey, String(value));
                }
            });
            return searchParams.toString();
        }
    });
    return response.data;
}

// Define types based on error messages observed
interface ColorResponse { id: string; name: string; colorCode: string; }
interface BrandResponse { id: string; name: string; }
interface SubCategoryResponse { id: string; name: string; Category: string; }

export interface ColorOption {
    name: string;
    colorCode: string;
}

export async function getColors(): Promise<ColorOption[]> {
    const response: AxiosResponse<ColorResponse[]> = await api.get<ColorResponse[]>('/colors');
    // Map to objects, unique by name
    const colorMap = new Map<string, ColorOption>();
    response.data.forEach(c => {
        if (!colorMap.has(c.name)) {
            colorMap.set(c.name, { name: c.name, colorCode: c.colorCode });
        }
    });
    return Array.from(colorMap.values()).sort((a, b) => a.name.localeCompare(b.name));
}

export async function getBrands(): Promise<string[]> {
    const response: AxiosResponse<BrandResponse[]> = await api.get<BrandResponse[]>('/brands');
    // Map to just names, unique and sorted
    const names = response.data.map(b => b.name);
    return Array.from(new Set(names)).sort();
}

export async function getSubCategories(category: string): Promise<string[]> {
    // Api likely expects a category query param to filter subcategories.
    const response: AxiosResponse<SubCategoryResponse[]> = await api.get<SubCategoryResponse[]>('/subcategories', {
        params: { category }
    });
    const names = response.data.map(s => s.name);
    return Array.from(new Set(names)).sort();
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