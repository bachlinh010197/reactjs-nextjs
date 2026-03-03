import { Badge } from "@/components/ui/badge";

const statusConfig: Record<
  string,
  { label: string; variant: "default" | "secondary" | "destructive" | "outline" }
> = {
  active: { label: "Hoạt động", variant: "default" },
  inactive: { label: "Không hoạt động", variant: "secondary" },
  draft: { label: "Nháp", variant: "outline" },
  archived: { label: "Lưu trữ", variant: "secondary" },
  pending: { label: "Chờ xử lý", variant: "outline" },
  confirmed: { label: "Đã xác nhận", variant: "default" },
  processing: { label: "Đang xử lý", variant: "default" },
  shipped: { label: "Đang giao", variant: "default" },
  delivered: { label: "Đã giao", variant: "default" },
  cancelled: { label: "Đã hủy", variant: "destructive" },
  refunded: { label: "Đã hoàn tiền", variant: "destructive" },
  paid: { label: "Đã thanh toán", variant: "default" },
  failed: { label: "Thất bại", variant: "destructive" },
  expired: { label: "Hết hạn", variant: "secondary" },
  in_transit: { label: "Đang vận chuyển", variant: "default" },
  picked_up: { label: "Đã lấy hàng", variant: "default" },
};

interface StatusBadgeProps {
  status: string;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status] || {
    label: status,
    variant: "outline" as const,
  };
  return <Badge variant={config.variant}>{config.label}</Badge>;
}
