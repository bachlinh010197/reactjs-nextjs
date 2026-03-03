"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, MoreHorizontal, Pencil, Trash2, Eye } from "lucide-react";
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
import { mockProducts } from "@/lib/mock-data";
import type { Product } from "@/types";

export default function ProductsPage() {
  const [search, setSearch] = useState("");

  const filtered = mockProducts.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const columns: Column<Product>[] = [
    {
      key: "name",
      title: "Sản phẩm",
      render: (item) => (
        <div>
          <p className="font-medium">{item.name}</p>
          <p className="text-sm text-muted-foreground">SKU: {item.sku}</p>
        </div>
      ),
    },
    {
      key: "category",
      title: "Danh mục",
      render: (item) => item.category.name,
    },
    {
      key: "price",
      title: "Giá",
      render: (item) => (
        <div>
          <p className="font-medium">{formatCurrency(item.price)}</p>
          {item.compareAtPrice && (
            <p className="text-sm text-muted-foreground line-through">
              {formatCurrency(item.compareAtPrice)}
            </p>
          )}
        </div>
      ),
    },
    {
      key: "quantity",
      title: "Tồn kho",
      render: (item) => (
        <span className={item.quantity === 0 ? "text-destructive font-medium" : ""}>
          {item.quantity}
        </span>
      ),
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
      render: (item) => (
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
      <PageHeader title="Sản phẩm" description="Quản lý danh sách sản phẩm">
        <Link href="/admin/products/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Thêm sản phẩm
          </Button>
        </Link>
      </PageHeader>

      <DataTable
        columns={columns}
        data={filtered}
        total={filtered.length}
        onSearch={setSearch}
        searchPlaceholder="Tìm kiếm sản phẩm..."
      />
    </div>
  );
}
