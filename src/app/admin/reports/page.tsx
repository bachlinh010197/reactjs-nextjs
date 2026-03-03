"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { formatCurrency } from "@/lib/format";
import { mockDashboardStats, mockOrders, mockProducts } from "@/lib/mock-data";
import { BarChart3, TrendingUp, Package, ShoppingCart } from "lucide-react";

export default function ReportsPage() {
  const stats = mockDashboardStats;
  const totalRevenue = mockOrders.reduce((sum, o) => sum + o.total, 0);
  const avgOrderValue = totalRevenue / mockOrders.length;

  return (
    <div className="space-y-6">
      <PageHeader title="Báo cáo" description="Thống kê và phân tích kinh doanh" />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Tổng doanh thu
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalRevenue)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Giá trị TB/đơn
            </CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(avgOrderValue)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Tổng sản phẩm
            </CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockProducts.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Tổng đơn hàng
            </CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockOrders.length}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Doanh thu theo tháng</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {stats.revenueByMonth.map((item) => (
              <div key={item.month} className="flex items-center gap-3">
                <span className="w-8 text-sm text-muted-foreground">{item.month}</span>
                <div className="flex-1 bg-muted rounded-full h-4">
                  <div
                    className="bg-primary rounded-full h-4 transition-all"
                    style={{ width: `${(item.revenue / 50000000) * 100}%` }}
                  />
                </div>
                <span className="text-sm font-medium w-32 text-right">
                  {formatCurrency(item.revenue)}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
