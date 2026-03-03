"use client";

import { Truck, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { formatCurrency } from "@/lib/format";
import { mockShippingMethods } from "@/lib/mock-data";

export default function ShippingPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Vận chuyển" description="Quản lý phương thức vận chuyển">
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Thêm phương thức
        </Button>
      </PageHeader>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {mockShippingMethods.map((method) => (
          <Card key={method.id}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-base">{method.name}</CardTitle>
              <StatusBadge status={method.status} />
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <Truck className="h-4 w-4 text-muted-foreground" />
                <span>Đơn vị: {method.carrier}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Thời gian giao:</span>
                <Badge variant="outline">{method.estimatedDays}</Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Phí vận chuyển:</span>
                <span className="font-medium">{formatCurrency(method.price)}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
