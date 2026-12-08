import { Metadata } from "next";
import { AuthForm } from "@/components/AuthForm";

export const metadata: Metadata = {
  title: "Đăng nhập – Skintopia",
  description: "Đăng nhập tài khoản khách hàng Skintopia bằng Email và Mật khẩu.",
};

export default function LoginPage() {
  return <AuthForm mode="login" />;
}
