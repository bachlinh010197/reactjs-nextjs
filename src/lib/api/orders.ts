import { apiClient } from "@/lib/api-client";
import type { Order, PaginatedResponse, QueryParams } from "@/types";

export const orderApi = {
  getAll: async (params?: QueryParams): Promise<PaginatedResponse<Order>> => {
    const { data } = await apiClient.get("/orders", { params });
    return data;
  },
  getById: async (id: string): Promise<Order> => {
    const { data } = await apiClient.get(`/orders/${id}`);
    return data;
  },
  create: async (order: Partial<Order>): Promise<Order> => {
    const { data } = await apiClient.post("/orders", order);
    return data;
  },
  updateStatus: async (id: string, status: string): Promise<Order> => {
    const { data } = await apiClient.patch(`/orders/${id}/status`, { status });
    return data;
  },
  cancel: async (id: string, reason?: string): Promise<Order> => {
    const { data } = await apiClient.post(`/orders/${id}/cancel`, { reason });
    return data;
  },
};
