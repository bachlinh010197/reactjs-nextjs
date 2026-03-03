import { apiClient } from "@/lib/api-client";
import type { User, PaginatedResponse, QueryParams } from "@/types";

export const userApi = {
  getAll: async (params?: QueryParams): Promise<PaginatedResponse<User>> => {
    const { data } = await apiClient.get("/users", { params });
    return data;
  },
  getById: async (id: string): Promise<User> => {
    const { data } = await apiClient.get(`/users/${id}`);
    return data;
  },
  create: async (user: Partial<User> & { password: string }): Promise<User> => {
    const { data } = await apiClient.post("/users", user);
    return data;
  },
  update: async (id: string, user: Partial<User>): Promise<User> => {
    const { data } = await apiClient.put(`/users/${id}`, user);
    return data;
  },
  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/users/${id}`);
  },
};
