"use client";

import { useState } from "react";
import { Plus, MoreHorizontal, Eye, Pencil, Trash2 } from "lucide-react";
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
import { mockCustomers } from "@/lib/mock-data";
import type { Customer } from "@/types";

export default function CustomersPage() {
  const [search, setSearch] = useState("");

  const filtered = mockCustomers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase())
  );

  const columns: Column<Customer>[] = [
    {
      key: "name",
      title: "Khách hàng",
      render: (item) => (
        <div>
          <p className="font-medium">{item.name}</p>
          <p className="text-sm text-muted-foreground">{item.email}</p>
        </div>
      ),
    },
    {
      key: "phone",
      title: "Số điện thoại",
      render: (item) => item.phone || "—",
    },
    {
      key: "totalOrders",
      title: "Đơn hàng",
      render: (item) => item.totalOrders,
    },
    {
      key: "totalSpent",
      title: "Tổng chi tiêu",
      render: (item) => formatCurrency(item.totalSpent),
    },
    {
      key: "status",
      title: "Trạng thái",
      render: (item) => <StatusBadge status={item.status} />,
    },
    {
      key: "createdAt",
      title: "Ngày tạo",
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
              <Pencil className="mr-2 h-4 w-4" />
              Chỉnh sửa
            </DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">
              <Trash2 className="mr-2 h-4 w-4" />
              Xóa
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Khách hàng" description="Quản lý thông tin khách hàng">
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Thêm khách hàng
        </Button>
      </PageHeader>

      <DataTable
        columns={columns}
        data={filtered}
        total={filtered.length}
        onSearch={setSearch}
        searchPlaceholder="Tìm kiếm khách hàng..."
      />
    </div>
  );
}
