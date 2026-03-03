"use client";

import { Bell, Info, CheckCircle, AlertTriangle, XCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/shared/page-header";
import { formatDateTime } from "@/lib/format";
import { mockNotifications } from "@/lib/mock-data";

const typeIcons = {
  info: Info,
  success: CheckCircle,
  warning: AlertTriangle,
  error: XCircle,
};

const typeColors = {
  info: "text-blue-500",
  success: "text-green-500",
  warning: "text-yellow-500",
  error: "text-red-500",
};

export default function NotificationsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Thông báo" description="Xem tất cả thông báo hệ thống">
        <Badge variant="outline">
          <Bell className="mr-1 h-3 w-3" />
          {mockNotifications.filter((n) => !n.read).length} chưa đọc
        </Badge>
      </PageHeader>

      <div className="space-y-3">
        {mockNotifications.map((notification) => {
          const Icon = typeIcons[notification.type];
          return (
            <Card
              key={notification.id}
              className={notification.read ? "opacity-60" : ""}
            >
              <CardContent className="flex items-start gap-4 py-4">
                <Icon className={`h-5 w-5 mt-0.5 ${typeColors[notification.type]}`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-medium">{notification.title}</p>
                    {!notification.read && (
                      <Badge variant="default" className="text-xs">
                        Mới
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    {notification.message}
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">
                    {formatDateTime(notification.createdAt)}
                  </p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
