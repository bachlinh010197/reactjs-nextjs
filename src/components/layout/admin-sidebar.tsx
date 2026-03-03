"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  UserCog,
  Tag,
  Truck,
  BarChart3,
  Bell,
  Settings,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar";

const menuItems = [
  {
    title: "Tổng quan",
    items: [
      { title: "Dashboard", href: "/admin", icon: LayoutDashboard },
    ],
  },
  {
    title: "Quản lý bán hàng",
    items: [
      { title: "Sản phẩm", href: "/admin/products", icon: Package },
      { title: "Đơn hàng", href: "/admin/orders", icon: ShoppingCart },
      { title: "Khách hàng", href: "/admin/customers", icon: Users },
    ],
  },
  {
    title: "Marketing",
    items: [
      { title: "Khuyến mãi", href: "/admin/promotions", icon: Tag },
    ],
  },
  {
    title: "Vận hành",
    items: [
      { title: "Vận chuyển", href: "/admin/shipping", icon: Truck },
    ],
  },
  {
    title: "Hệ thống",
    items: [
      { title: "Người dùng", href: "/admin/users", icon: UserCog },
      { title: "Báo cáo", href: "/admin/reports", icon: BarChart3 },
      { title: "Thông báo", href: "/admin/notifications", icon: Bell },
      { title: "Cài đặt", href: "/admin/settings", icon: Settings },
    ],
  },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader className="border-b px-6 py-4">
        <Link href="/admin" className="flex items-center gap-2">
          <Package className="h-6 w-6 text-primary" />
          <span className="text-lg font-bold">E-Commerce</span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        {menuItems.map((group) => (
          <SidebarGroup key={group.title}>
            <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname === item.href}
                    >
                      <Link href={item.href}>
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter className="border-t p-4">
        <p className="text-xs text-muted-foreground">
          © 2025 E-Commerce SaaS
        </p>
      </SidebarFooter>
    </Sidebar>
  );
}
