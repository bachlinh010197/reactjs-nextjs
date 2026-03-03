import { apiClient } from "@/lib/api-client";
import type { Product, PaginatedResponse, QueryParams } from "@/types";

export const productApi = {
  getAll: async (params?: QueryParams): Promise<PaginatedResponse<Product>> => {
    const { data } = await apiClient.get("/products", { params });
    return data;
  },
  getById: async (id: string): Promise<Product> => {
    const { data } = await apiClient.get(`/products/${id}`);
    return data;
  },
  create: async (product: Partial<Product>): Promise<Product> => {
    const { data } = await apiClient.post("/products", product);
    return data;
  },
  update: async (id: string, product: Partial<Product>): Promise<Product> => {
    const { data } = await apiClient.put(`/products/${id}`, product);
    return data;
  },
  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/products/${id}`);
  },
};
