import { apiClient } from "@/lib/api-client";
import type { ShippingMethod, Shipment } from "@/types";

export const shippingApi = {
  getMethods: async (): Promise<ShippingMethod[]> => {
    const { data } = await apiClient.get("/shipping/methods");
    return data;
  },
  getShipment: async (orderId: string): Promise<Shipment> => {
    const { data } = await apiClient.get(`/shipping/shipments/${orderId}`);
    return data;
  },
  createShipment: async (shipment: Partial<Shipment>): Promise<Shipment> => {
    const { data } = await apiClient.post("/shipping/shipments", shipment);
    return data;
  },
  updateTracking: async (id: string, trackingNumber: string): Promise<Shipment> => {
    const { data } = await apiClient.patch(`/shipping/shipments/${id}`, { trackingNumber });
    return data;
  },
};
