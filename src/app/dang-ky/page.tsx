import { Metadata } from "next";
import { AuthForm } from "@/components/AuthForm";

export const metadata: Metadata = {
  title: "Đăng ký – Skintopia",
  description:
    "Tạo tài khoản Skintopia để lưu hồ sơ làn da, nhật ký theo dõi và giỏ hàng.",
};

export default function RegisterPage() {
  return <AuthForm mode="register" />;
}
