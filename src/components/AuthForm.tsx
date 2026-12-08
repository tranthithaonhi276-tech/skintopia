"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  AlertCircle,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { MascotAvatar } from "@/components/MascotAvatar";

interface AuthFormProps {
  mode: "login" | "register";
}

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const { user, isReady, authProvider, login, register } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isReady && user) {
      router.replace("/tai-khoan");
    }
  }, [isReady, user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfoMessage(null);

    if (mode === "register" && password !== confirmPassword) {
      setError("Mật khẩu xác nhận không khớp. Vui lòng kiểm tra lại.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res =
        mode === "register"
          ? await register({ name, email, password })
          : await login({ email, password });

      if (!res.ok) {
        setError(res.error || "Có lỗi xảy ra, vui lòng thử lại.");
        return;
      }

      if (res.needsEmailVerification) {
        setInfoMessage(
          res.message ||
            "Đăng ký thành công! Vui lòng kiểm tra email để xác nhận tài khoản."
        );
        return;
      }

      router.push("/tai-khoan");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFillDemo = () => {
    setEmail("demo@skintopia.vn");
    setPassword("123456");
    setError(null);
  };

  const isRegister = mode === "register";

  return (
    <div className="mx-auto max-w-md px-4 py-10 sm:py-14">
      <div className="rounded-3xl border border-[#dceee6] bg-white p-6 sm:p-8 shadow-sm space-y-6">
        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <MascotAvatar
              mascotId={isRegister ? "ca-sau" : "ca-map"}
              size="md"
              className="!rounded-3xl"
            />
          </div>
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#f2fbf7] border border-[#dceee6] px-3 py-0.5 text-[11px] font-bold text-[#1e293b]">
              <Sparkles className="h-3 w-3 text-[#f07b62]" />
              Tài khoản Skintopia
            </span>
            <h1 className="mt-2 text-2xl font-extrabold text-[#1e293b]">
              {isRegister ? "Tạo tài khoản mới" : "Đăng nhập Skintopia"}
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-500">
              {isRegister
                ? "Lưu hồ sơ làn da, nhật ký Theo dõi và Giỏ hàng riêng của bạn."
                : "Chào mừng bạn quay lại cùng Mượt, Shark và Cự Cãi!"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 rounded-2xl bg-[#f2fbf7] p-1 border border-[#dceee6]">
          <Link
            href="/dang-nhap"
            className={`rounded-xl py-2 text-center text-xs font-bold transition-colors ${
              !isRegister
                ? "bg-[#1e293b] text-white shadow-2xs"
                : "text-slate-600 hover:text-[#1e293b]"
            }`}
          >
            Đăng nhập
          </Link>
          <Link
            href="/dang-ky"
            className={`rounded-xl py-2 text-center text-xs font-bold transition-colors ${
              isRegister
                ? "bg-[#1e293b] text-white shadow-2xs"
                : "text-slate-600 hover:text-[#1e293b]"
            }`}
          >
            Đăng ký
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <div>
              <label
                htmlFor="auth-name"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Họ và tên
              </label>
              <div className="relative">
                <User className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="auth-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ví dụ: Nguyễn Minh Anh"
                  className="w-full rounded-xl border border-slate-200 bg-[#f2fbf7]/50 pl-10 pr-3.5 py-2.5 text-sm text-[#1e293b] placeholder:text-slate-400 focus:border-[#1e293b] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          )}

          <div>
            <label
              htmlFor="auth-email"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Email
            </label>
            <div className="relative">
              <Mail className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="auth-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ban@email.com"
                className="w-full rounded-xl border border-slate-200 bg-[#f2fbf7]/50 pl-10 pr-3.5 py-2.5 text-sm text-[#1e293b] placeholder:text-slate-400 focus:border-[#1e293b] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="auth-password"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Mật khẩu
            </label>
            <div className="relative">
              <Lock className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="auth-password"
                type={showPassword ? "text" : "password"}
                required
                minLength={6}
                autoComplete={isRegister ? "new-password" : "current-password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Tối thiểu 6 ký tự"
                className="w-full rounded-xl border border-slate-200 bg-[#f2fbf7]/50 pl-10 pr-10 py-2.5 text-sm text-[#1e293b] placeholder:text-slate-400 focus:border-[#1e293b] focus:bg-white focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {isRegister && (
            <div>
              <label
                htmlFor="auth-confirm-password"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Xác nhận mật khẩu
              </label>
              <div className="relative">
                <Lock className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="auth-confirm-password"
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={6}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Nhập lại mật khẩu"
                  className="w-full rounded-xl border border-slate-200 bg-[#f2fbf7]/50 pl-10 pr-3.5 py-2.5 text-sm text-[#1e293b] placeholder:text-slate-400 focus:border-[#1e293b] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700"
            >
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {infoMessage && (
            <div
              role="status"
              className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-800"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600" />
              <span>{infoMessage}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#1e293b] py-3 text-sm font-bold text-white hover:bg-[#334155] disabled:opacity-70 transition-colors cursor-pointer"
          >
            {isSubmitting
              ? "Đang xử lý..."
              : isRegister
              ? "Tạo tài khoản Skintopia"
              : "Đăng nhập"}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        {authProvider === "supabase" ? (
          <div className="rounded-2xl bg-[#f2fbf7] border border-[#dceee6] p-3 flex items-center justify-center gap-2 text-xs font-semibold text-emerald-800">
            <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
            <span>Kết nối an toàn qua Supabase Cloud Auth</span>
          </div>
        ) : (
          !isRegister && (
            <div className="rounded-2xl bg-[#f2fbf7] border border-[#dceee6] p-3.5 flex items-center justify-between gap-2 text-xs">
              <div className="text-slate-600">
                <p className="font-bold text-[#1e293b]">Dùng thử nhanh:</p>
                <p className="text-[11px]">demo@skintopia.vn · 123456</p>
              </div>
              <button
                type="button"
                onClick={handleFillDemo}
                className="rounded-xl bg-white border border-[#cde8dc] px-3 py-1.5 text-[11px] font-bold text-[#1e293b] hover:border-[#1e293b] transition-colors cursor-pointer shrink-0"
              >
                Điền sẵn
              </button>
            </div>
          )
        )}
      </div>
    </div>
  );
}
