"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LogOut,
  CheckCircle2,
  Sparkles,
  CalendarDays,
  ShoppingBag,
  ShieldAlert,
  Save,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { MascotAvatar } from "@/components/MascotAvatar";

const SKIN_TYPE_OPTIONS = [
  "Chưa xác định",
  "Da dầu",
  "Da khô",
  "Da hỗn hợp thiên dầu",
  "Da hỗn hợp thiên khô",
  "Da nhạy cảm",
  "Da thường",
];

const COMMON_ALLERGENS = [
  "Hương liệu (Fragrance)",
  "Cồn khô (Alcohol Denat)",
  "Tinh dầu (Essential Oils)",
  "Salicylic Acid (BHA)",
  "Vitamin C nồng độ cao",
  "Paraben",
  "Silicone",
];

export default function AccountPage() {
  const router = useRouter();
  const { user, isReady, authProvider, logout, updateProfile } = useAuth();
  const { totalCount } = useCart();

  const [name, setName] = useState("");
  const [skinType, setSkinType] = useState("Chưa xác định");
  const [allergies, setAllergies] = useState<string[]>([]);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (isReady && !user) {
      router.replace("/dang-nhap");
      return;
    }
    if (user) {
      setName(user.name);
      setSkinType(user.skinProfile.skinType);
      setAllergies(user.skinProfile.allergies);
    }
  }, [isReady, user, router]);

  if (!isReady || !user) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center text-sm text-slate-500">
        Đang tải thông tin tài khoản...
      </div>
    );
  }

  const toggleAllergen = (item: string) => {
    setAllergies((prev) =>
      prev.includes(item) ? prev.filter((a) => a !== item) : [...prev, item]
    );
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateProfile({
      name,
      skinProfile: { skinType, allergies },
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 space-y-8">
      <section className="rounded-3xl border border-[#dceee6] bg-white p-6 sm:p-8 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <MascotAvatar mascotId="ca-sau" size="md" className="!rounded-3xl" />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex rounded-full bg-[#f2fbf7] border border-[#dceee6] px-2.5 py-0.5 text-[11px] font-bold text-[#1e293b]">
                Thành viên Skintopia
              </span>
              <span
                className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                  authProvider === "supabase"
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {authProvider === "supabase"
                  ? "Đồng bộ Cloud (Supabase)"
                  : "Lưu cục bộ trình duyệt"}
              </span>
            </div>
            <h1 className="mt-1 text-xl sm:text-2xl font-extrabold text-[#1e293b]">
              Xin chào, {user.name}!
            </h1>
            <p className="text-xs text-slate-500">
              {user.email} · Tham gia ngày {user.createdAt}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100 transition-colors cursor-pointer"
        >
          <LogOut className="h-4 w-4" />
          Đăng xuất
        </button>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link
          href="/tu-van"
          className="rounded-2xl border border-[#dceee6] bg-white p-4 hover:border-[#1e293b] transition-colors flex items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f2fbf7] text-[#f07b62]">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-[#1e293b]">Tư vấn cá nhân hóa</p>
            <p className="text-[11px] text-slate-500">Tìm sản phẩm hợp da &amp; ví tiền</p>
          </div>
        </Link>

        <Link
          href="/theo-doi"
          className="rounded-2xl border border-[#dceee6] bg-white p-4 hover:border-[#1e293b] transition-colors flex items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f2fbf7] text-[#7bc47f]">
            <CalendarDays className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-[#1e293b]">Nhật ký Theo dõi</p>
            <p className="text-[11px] text-slate-500">Ghi nhận tiến triển theo ngày</p>
          </div>
        </Link>

        <Link
          href="/gio-hang"
          className="rounded-2xl border border-[#dceee6] bg-white p-4 hover:border-[#1e293b] transition-colors flex items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f2fbf7] text-[#1e293b]">
            <ShoppingBag className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-[#1e293b]">
              Giỏ hàng ({totalCount})
            </p>
            <p className="text-[11px] text-slate-500">Xem lại các món đang cân nhắc</p>
          </div>
        </Link>
      </div>

      <form
        onSubmit={handleSave}
        className="rounded-3xl border border-[#dceee6] bg-white p-6 sm:p-8 shadow-2xs space-y-6"
      >
        <div>
          <h2 className="text-lg font-bold text-[#1e293b]">
            Hồ sơ làn da &amp; Thành phần cần tránh
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Lưu sẵn thông tin để Mượt, Shark và Cự Cãi nhớ loại da cùng thành phần dễ kích ứng của bạn.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="profile-name"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Tên hiển thị
            </label>
            <input
              id="profile-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-[#f2fbf7]/50 px-3.5 py-2.5 text-sm text-[#1e293b] focus:border-[#1e293b] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="profile-skintype"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Loại da của bạn
            </label>
            <select
              id="profile-skintype"
              value={skinType}
              onChange={(e) => setSkinType(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-[#f2fbf7]/50 px-3.5 py-2.5 text-sm text-[#1e293b] focus:border-[#1e293b] focus:bg-white focus:outline-none"
            >
              {SKIN_TYPE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-700 flex items-center gap-1.5 mb-2.5">
            <ShieldAlert className="h-4 w-4 text-[#f07b62]" />
            Thành phần bạn từng bị kích ứng / dị ứng (bấm chọn):
          </p>
          <div className="flex flex-wrap gap-2">
            {COMMON_ALLERGENS.map((item) => {
              const active = allergies.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleAllergen(item)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? "border-[#f07b62] bg-[#f07b62] text-white"
                      : "border-[#dceee6] bg-[#f2fbf7]/60 text-slate-700 hover:border-[#1e293b]/40"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        {saved && (
          <div className="flex items-center gap-2 rounded-xl bg-[#f2fbf7] border border-[#cde8dc] px-3.5 py-2.5 text-xs font-semibold text-[#1e293b]">
            <CheckCircle2 className="h-4 w-4 text-[#7bc47f]" />
            <span>Đã lưu hồ sơ làn da của bạn thành công!</span>
          </div>
        )}

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-[#1e293b] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#334155] transition-colors cursor-pointer"
        >
          <Save className="h-4 w-4" />
          Lưu thay đổi
        </button>
      </form>
    </div>
  );
}
