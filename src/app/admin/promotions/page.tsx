"use client";

import { useState } from "react";
import { Plus, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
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
import { mockPromotions } from "@/lib/mock-data";
import type { Promotion } from "@/types";

const typeLabels: Record<string, string> = {
  percentage: "Giảm %",
  fixed_amount: "Giảm cố định",
  free_shipping: "Miễn phí ship",
  buy_x_get_y: "Mua X tặng Y",
};

export default function PromotionsPage() {
  const [search, setSearch] = useState("");

  const filtered = mockPromotions.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.code.toLowerCase().includes(search.toLowerCase())
  );

  const columns: Column<Promotion>[] = [
    {
      key: "name",
      title: "Tên khuyến mãi",
      render: (item) => (
        <div>
          <p className="font-medium">{item.name}</p>
          <p className="text-sm text-muted-foreground font-mono">{item.code}</p>
        </div>
      ),
    },
    {
      key: "type",
      title: "Loại",
      render: (item) => typeLabels[item.type] || item.type,
    },
    {
      key: "value",
      title: "Giá trị",
      render: (item) =>
        item.type === "percentage"
          ? `${item.value}%`
          : item.type === "free_shipping"
            ? "Miễn phí"
            : formatCurrency(item.value),
    },
    {
      key: "usage",
      title: "Sử dụng",
      render: (item) =>
        `${item.usageCount}/${item.usageLimit || "∞"}`,
    },
    {
      key: "period",
      title: "Thời gian",
      render: (item) => (
        <div className="text-sm">
          <p>{formatDate(item.startDate)}</p>
          <p className="text-muted-foreground">→ {formatDate(item.endDate)}</p>
        </div>
      ),
    },
    {
      key: "status",
      title: "Trạng thái",
      render: (item) => <StatusBadge status={item.status} />,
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
      <PageHeader title="Khuyến mãi" description="Quản lý mã giảm giá & khuyến mãi">
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Tạo khuyến mãi
        </Button>
      </PageHeader>

      <DataTable
        columns={columns}
        data={filtered}
        total={filtered.length}
        onSearch={setSearch}
        searchPlaceholder="Tìm theo tên hoặc mã..."
      />
    </div>
  );
}
