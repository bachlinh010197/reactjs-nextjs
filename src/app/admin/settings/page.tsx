"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { PageHeader } from "@/components/shared/page-header";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Cài đặt" description="Cấu hình hệ thống cửa hàng" />

      <div className="space-y-6 max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle>Thông tin cửa hàng</CardTitle>
            <CardDescription>
              Cập nhật thông tin cơ bản của cửa hàng
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="storeName">Tên cửa hàng</Label>
              <Input id="storeName" defaultValue="E-Commerce Store" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="storeEmail">Email liên hệ</Label>
              <Input id="storeEmail" type="email" defaultValue="contact@ecommerce.vn" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="storePhone">Số điện thoại</Label>
              <Input id="storePhone" defaultValue="0901234567" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="storeAddress">Địa chỉ</Label>
              <Textarea
                id="storeAddress"
                defaultValue="123 Nguyễn Huệ, Quận 1, TP.HCM"
              />
            </div>
            <Button>Lưu thay đổi</Button>
          </CardContent>
        </Card>

        <Separator />

        <Card>
          <CardHeader>
            <CardTitle>Cấu hình SEO</CardTitle>
            <CardDescription>
              Tối ưu hóa SEO cho cửa hàng
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="metaTitle">Meta Title</Label>
              <Input id="metaTitle" defaultValue="E-Commerce - Mua sắm trực tuyến" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="metaDescription">Meta Description</Label>
              <Textarea
                id="metaDescription"
                defaultValue="Cửa hàng trực tuyến với hàng ngàn sản phẩm chất lượng, giá tốt nhất"
              />
            </div>
            <Button>Lưu cấu hình</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
