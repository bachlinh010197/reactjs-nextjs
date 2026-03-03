import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { productApi } from "@/lib/api/products";
import { orderApi } from "@/lib/api/orders";
import { customerApi } from "@/lib/api/customers";
import { promotionApi } from "@/lib/api/promotions";
import { shippingApi } from "@/lib/api/shipping";
import { dashboardApi } from "@/lib/api/dashboard";
import { userApi } from "@/lib/api/users";
import type { QueryParams, Product, Promotion, User } from "@/types";

export function useProducts(params?: QueryParams) {
  return useQuery({
    queryKey: ["products", params],
    queryFn: () => productApi.getAll(params),
  });
}

export function useProduct(id: string) {
  return useQuery({
    queryKey: ["products", id],
    queryFn: () => productApi.getById(id),
    enabled: !!id,
  });
}

export function useCreateProduct() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (product: Partial<Product>) => productApi.create(product),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["products"] }),
  });
}

export function useUpdateProduct() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...product }: Partial<Product> & { id: string }) =>
      productApi.update(id, product),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["products"] }),
  });
}

export function useDeleteProduct() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => productApi.delete(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["products"] }),
  });
}

export function useOrders(params?: QueryParams) {
  return useQuery({
    queryKey: ["orders", params],
    queryFn: () => orderApi.getAll(params),
  });
}

export function useOrder(id: string) {
  return useQuery({
    queryKey: ["orders", id],
    queryFn: () => orderApi.getById(id),
    enabled: !!id,
  });
}

export function useUpdateOrderStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      orderApi.updateStatus(id, status),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["orders"] }),
  });
}

export function useCustomers(params?: QueryParams) {
  return useQuery({
    queryKey: ["customers", params],
    queryFn: () => customerApi.getAll(params),
  });
}

export function useCustomer(id: string) {
  return useQuery({
    queryKey: ["customers", id],
    queryFn: () => customerApi.getById(id),
    enabled: !!id,
  });
}

export function usePromotions(params?: QueryParams) {
  return useQuery({
    queryKey: ["promotions", params],
    queryFn: () => promotionApi.getAll(params),
  });
}

export function useCreatePromotion() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (promotion: Partial<Promotion>) =>
      promotionApi.create(promotion),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["promotions"] }),
  });
}

export function useShippingMethods() {
  return useQuery({
    queryKey: ["shipping-methods"],
    queryFn: () => shippingApi.getMethods(),
  });
}

export function useShipment(orderId: string) {
  return useQuery({
    queryKey: ["shipments", orderId],
    queryFn: () => shippingApi.getShipment(orderId),
    enabled: !!orderId,
  });
}

export function useDashboardStats() {
  return useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: () => dashboardApi.getStats(),
  });
}

export function useUsers(params?: QueryParams) {
  return useQuery({
    queryKey: ["users", params],
    queryFn: () => userApi.getAll(params),
  });
}

export function useCreateUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (user: Partial<User> & { password: string }) =>
      userApi.create(user),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["users"] }),
  });
}
