import { apiClient } from "@/lib/api-client";
import type { Promotion, PaginatedResponse, QueryParams } from "@/types";

export const promotionApi = {
  getAll: async (params?: QueryParams): Promise<PaginatedResponse<Promotion>> => {
    const { data } = await apiClient.get("/promotions", { params });
    return data;
  },
  getById: async (id: string): Promise<Promotion> => {
    const { data } = await apiClient.get(`/promotions/${id}`);
    return data;
  },
  create: async (promotion: Partial<Promotion>): Promise<Promotion> => {
    const { data } = await apiClient.post("/promotions", promotion);
    return data;
  },
  update: async (id: string, promotion: Partial<Promotion>): Promise<Promotion> => {
    const { data } = await apiClient.put(`/promotions/${id}`, promotion);
    return data;
  },
  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/promotions/${id}`);
  },
  validate: async (code: string): Promise<Promotion> => {
    const { data } = await apiClient.post("/promotions/validate", { code });
    return data;
  },
};
