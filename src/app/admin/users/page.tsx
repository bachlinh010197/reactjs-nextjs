"use client";

import { useState } from "react";
import { Plus, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DataTable, type Column } from "@/components/shared/data-table";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { formatDate } from "@/lib/format";
import { mockUsers } from "@/lib/mock-data";
import type { User } from "@/types";

const roleLabels: Record<string, string> = {
  admin: "Quản trị viên",
  manager: "Quản lý",
  staff: "Nhân viên",
};

export default function UsersPage() {
  const [search, setSearch] = useState("");

  const filtered = mockUsers.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  const columns: Column<User>[] = [
    {
      key: "name",
      title: "Người dùng",
      render: (item) => (
        <div>
          <p className="font-medium">{item.name}</p>
          <p className="text-sm text-muted-foreground">{item.email}</p>
        </div>
      ),
    },
    {
      key: "role",
      title: "Vai trò",
      render: (item) => (
        <Badge variant="outline">{roleLabels[item.role] || item.role}</Badge>
      ),
    },
    {
      key: "phone",
      title: "Số điện thoại",
      render: (item) => item.phone || "—",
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
      <PageHeader title="Người dùng" description="Quản lý tài khoản nhân sự">
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Thêm người dùng
        </Button>
      </PageHeader>

      <DataTable
        columns={columns}
        data={filtered}
        total={filtered.length}
        onSearch={setSearch}
        searchPlaceholder="Tìm kiếm người dùng..."
      />
    </div>
  );
}
