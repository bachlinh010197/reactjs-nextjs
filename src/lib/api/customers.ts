import { apiClient } from "@/lib/api-client";
import type { Customer, PaginatedResponse, QueryParams } from "@/types";

export const customerApi = {
  getAll: async (params?: QueryParams): Promise<PaginatedResponse<Customer>> => {
    const { data } = await apiClient.get("/customers", { params });
    return data;
  },
  getById: async (id: string): Promise<Customer> => {
    const { data } = await apiClient.get(`/customers/${id}`);
    return data;
  },
  create: async (customer: Partial<Customer>): Promise<Customer> => {
    const { data } = await apiClient.post("/customers", customer);
    return data;
  },
  update: async (id: string, customer: Partial<Customer>): Promise<Customer> => {
    const { data } = await apiClient.put(`/customers/${id}`, customer);
    return data;
  },
  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/customers/${id}`);
  },
};
