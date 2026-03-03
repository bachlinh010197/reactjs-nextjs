"use client";

import { useState } from "react";
import { MoreHorizontal, Eye, Truck, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DataTable, type Column } from "@/components/shared/data-table";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { formatCurrency, formatDate } from "@/lib/format";
import { mockOrders } from "@/lib/mock-data";
import type { Order } from "@/types";

export default function OrdersPage() {
  const [search, setSearch] = useState("");

  const filtered = mockOrders.filter(
    (o) =>
      o.orderNumber.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.name.toLowerCase().includes(search.toLowerCase())
  );

  const columns: Column<Order>[] = [
    {
      key: "orderNumber",
      title: "Mã đơn",
      render: (item) => <span className="font-medium">{item.orderNumber}</span>,
    },
    {
      key: "customer",
      title: "Khách hàng",
      render: (item) => (
        <div>
          <p className="font-medium">{item.customer.name}</p>
          <p className="text-sm text-muted-foreground">{item.customer.email}</p>
        </div>
      ),
    },
    {
      key: "items",
      title: "Số SP",
      render: (item) => item.items.length,
    },
    {
      key: "total",
      title: "Tổng tiền",
      render: (item) => (
        <span className="font-medium">{formatCurrency(item.total)}</span>
      ),
    },
    {
      key: "status",
      title: "Trạng thái",
      render: (item) => <StatusBadge status={item.status} />,
    },
    {
      key: "paymentStatus",
      title: "Thanh toán",
      render: (item) => <StatusBadge status={item.paymentStatus} />,
    },
    {
      key: "createdAt",
      title: "Ngày đặt",
      render: (item) => formatDate(item.createdAt),
    },
    {
      key: "actions",
      title: "",
      className: "w-12",
      render: () => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>
              <Eye className="mr-2 h-4 w-4" />
              Xem chi tiết
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Truck className="mr-2 h-4 w-4" />
              Cập nhật vận chuyển
            </DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">
              <XCircle className="mr-2 h-4 w-4" />
              Hủy đơn
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Đơn hàng" description="Quản lý đơn hàng của cửa hàng" />

      <DataTable
        columns={columns}
        data={filtered}
        total={filtered.length}
        onSearch={setSearch}
        searchPlaceholder="Tìm theo mã đơn hoặc tên khách hàng..."
      />
    </div>
  );
}
