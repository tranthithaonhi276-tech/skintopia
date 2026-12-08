"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, User } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

export function Navbar() {
  const pathname = usePathname();
  const { totalCount } = useCart();
  const { user, isReady } = useAuth();

  const isIntro = pathname === "/" || pathname.startsWith("/gioi-thieu");
  const isConsult = pathname.startsWith("/tu-van");
  const isTrack = pathname.startsWith("/theo-doi");
  const isCart = pathname.startsWith("/gio-hang");
  const isAccount = pathname.startsWith("/tai-khoan");
  const isAuthPage =
    pathname.startsWith("/dang-nhap") || pathname.startsWith("/dang-ky");

  return (
    <header className="sticky top-0 z-40 border-b border-[#dceee6] bg-[#f2fbf7]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="h-2.5 w-2.5 rounded-full bg-[#f07b62]" />
          <span className="text-lg font-extrabold tracking-tight text-[#1e293b]">
            Skintopia
          </span>
        </Link>

        {/* 4 Navigation Items: Giới thiệu · Tư vấn · Theo dõi · Giỏ hàng */}
        <nav className="flex items-center gap-1 sm:gap-2">
          <Link
            href="/"
            className={`rounded-full px-3 sm:px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-colors ${
              isIntro
                ? "bg-[#1e293b] text-white"
                : "text-slate-600 hover:bg-white/80 hover:text-[#1e293b]"
            }`}
          >
            Giới thiệu
          </Link>

          <Link
            href="/tu-van"
            className={`rounded-full px-3 sm:px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-colors ${
              isConsult
                ? "bg-[#1e293b] text-white"
                : "text-slate-600 hover:bg-white/80 hover:text-[#1e293b]"
            }`}
          >
            Tư vấn
          </Link>

          <Link
            href="/theo-doi"
            className={`rounded-full px-3 sm:px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-colors ${
              isTrack
                ? "bg-[#1e293b] text-white"
                : "text-slate-600 hover:bg-white/80 hover:text-[#1e293b]"
            }`}
          >
            Theo dõi
          </Link>

          <Link
            href="/gio-hang"
            className={`inline-flex items-center gap-1.5 rounded-full px-3 sm:px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-colors ${
              isCart
                ? "bg-[#1e293b] text-white"
                : "border border-[#cde8dc] bg-white text-[#1e293b] hover:border-[#1e293b]"
            }`}
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Giỏ hàng</span>
            {totalCount > 0 && (
              <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#f07b62] px-1 text-[10px] font-extrabold text-white">
                {totalCount}
              </span>
            )}
          </Link>

          {isReady && user ? (
            <Link
              href="/tai-khoan"
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 sm:px-3 py-1 text-xs sm:text-sm font-semibold transition-colors ${
                isAccount
                  ? "bg-[#1e293b] text-white"
                  : "border border-[#cde8dc] bg-white text-[#1e293b] hover:border-[#1e293b]"
              }`}
            >
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-extrabold ${
                  isAccount
                    ? "bg-[#f07b62] text-white"
                    : "bg-[#1e293b] text-white"
                }`}
              >
                {user.name.trim().charAt(0).toUpperCase()}
              </span>
              <span className="hidden md:inline max-w-[100px] truncate">
                {user.name}
              </span>
            </Link>
          ) : (
            <Link
              href="/dang-nhap"
              className={`inline-flex items-center gap-1.5 rounded-full px-3 sm:px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-colors ${
                isAuthPage
                  ? "bg-[#1e293b] text-white"
                  : "border border-[#cde8dc] bg-white text-[#1e293b] hover:border-[#1e293b]"
              }`}
            >
              <User className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Đăng nhập</span>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
