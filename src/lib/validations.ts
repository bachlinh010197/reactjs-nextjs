import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Email không hợp lệ"),
  password: z.string().min(6, "Mật khẩu tối thiểu 6 ký tự"),
});

export type LoginFormData = z.infer<typeof loginSchema>;

export const productSchema = z.object({
  name: z.string().min(1, "Tên sản phẩm không được để trống"),
  description: z.string().min(1, "Mô tả không được để trống"),
  price: z.number().min(0, "Giá phải lớn hơn hoặc bằng 0"),
  compareAtPrice: z.number().min(0).optional(),
  sku: z.string().min(1, "SKU không được để trống"),
  barcode: z.string().optional(),
  quantity: z.number().int().min(0, "Số lượng phải >= 0"),
  status: z.enum(["active", "draft", "archived"]),
});

export type ProductFormData = z.infer<typeof productSchema>;

export const customerSchema = z.object({
  name: z.string().min(1, "Tên khách hàng không được để trống"),
  email: z.string().email("Email không hợp lệ"),
  phone: z.string().optional(),
});

export type CustomerFormData = z.infer<typeof customerSchema>;

export const promotionSchema = z.object({
  name: z.string().min(1, "Tên khuyến mãi không được để trống"),
  code: z.string().min(1, "Mã khuyến mãi không được để trống"),
  type: z.enum(["percentage", "fixed_amount", "free_shipping", "buy_x_get_y"]),
  value: z.number().min(0, "Giá trị phải >= 0"),
  minOrderValue: z.number().min(0).optional(),
  maxDiscount: z.number().min(0).optional(),
  usageLimit: z.number().int().min(0).optional(),
  startDate: z.string().min(1, "Ngày bắt đầu không được để trống"),
  endDate: z.string().min(1, "Ngày kết thúc không được để trống"),
});

export type PromotionFormData = z.infer<typeof promotionSchema>;

export const userSchema = z.object({
  name: z.string().min(1, "Tên không được để trống"),
  email: z.string().email("Email không hợp lệ"),
  password: z.string().min(6, "Mật khẩu tối thiểu 6 ký tự"),
  role: z.enum(["admin", "manager", "staff"]),
  phone: z.string().optional(),
});

export type UserFormData = z.infer<typeof userSchema>;
