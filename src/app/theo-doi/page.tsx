"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CalendarDays, BellRing, Plus, CheckCircle2, Camera, User } from "lucide-react";
import { MascotAvatar } from "@/components/MascotAvatar";
import { useAuth } from "@/context/AuthContext";
import { getSupabaseClient } from "@/lib/supabaseClient";

interface TrackLog {
  id: string;
  productName: string;
  dayNumber: number;
  date: string;
  note: string;
  feeling: "tot" | "binh-thuong" | "kich-ung";
}

interface SupabaseTrackRow {
  id: string;
  product_name: string;
  day_number: number;
  log_date: string;
  note: string;
  feeling: "tot" | "binh-thuong" | "kich-ung";
}

const INITIAL_LOGS: TrackLog[] = [
  {
    id: "log-1",
    productName: "Gel rửa mặt dịu nhẹ CeraVe Foaming Cleanser",
    dayNumber: 1,
    date: "2026-12-01",
    note: "Bắt đầu dùng sáng và tối, cảm giác thoáng nhẹ không căng da.",
    feeling: "tot",
  },
  {
    id: "log-2",
    productName: "Gel rửa mặt dịu nhẹ CeraVe Foaming Cleanser",
    dayNumber: 7,
    date: "2026-12-07",
    note: "Sau 7 ngày vùng chữ T đỡ bóng dầu hơn, không có dấu hiệu đỏ rát.",
    feeling: "tot",
  },
];

function mapSupabaseTrackRow(row: SupabaseTrackRow): TrackLog {
  return {
    id: row.id,
    productName: row.product_name,
    dayNumber: row.day_number,
    date: row.log_date,
    note: row.note,
    feeling: row.feeling,
  };
}

export default function TrackPage() {
  const { user, isReady, authProvider } = useAuth();
  const [logs, setLogs] = useState<TrackLog[]>(INITIAL_LOGS);
  const [loadedKey, setLoadedKey] = useState<string | null>(null);
  const [usingSupabaseLogs, setUsingSupabaseLogs] = useState(false);
  const [productName, setProductName] = useState("");
  const [dayNumber, setDayNumber] = useState("1");
  const [note, setNote] = useState("");
  const [feeling, setFeeling] = useState<TrackLog["feeling"]>("tot");
  const [savedNotice, setSavedNotice] = useState(false);

  const storageKey = `skintopia_logs_${user?.id ?? "guest"}`;

  useEffect(() => {
    if (!isReady || typeof window === "undefined") return;
    let active = true;

    const loadLocalFallback = () => {
      try {
        const raw = window.localStorage.getItem(storageKey);
        if (raw) {
          const parsed = JSON.parse(raw);
          setLogs(
            Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_LOGS
          );
        } else {
          setLogs(INITIAL_LOGS);
        }
      } catch {
        setLogs(INITIAL_LOGS);
      }
      setUsingSupabaseLogs(false);
      setLoadedKey(storageKey);
    };

    const supabase = getSupabaseClient();
    if (authProvider === "supabase" && supabase && user) {
      (async () => {
        try {
          const { data, error } = await supabase
            .from("track_logs")
            .select("id, product_name, day_number, log_date, note, feeling")
            .eq("user_id", user.id)
            .order("created_at", { ascending: false });

          if (!active) return;
          if (!error && Array.isArray(data)) {
            setLogs((data as SupabaseTrackRow[]).map(mapSupabaseTrackRow));
            setUsingSupabaseLogs(true);
            setLoadedKey(storageKey);
            return;
          }
        } catch {
          // Table may not exist yet; gracefully fall back to localStorage
        }
        if (active) loadLocalFallback();
      })();

      return () => {
        active = false;
      };
    }

    loadLocalFallback();
    return () => {
      active = false;
    };
  }, [isReady, authProvider, user, storageKey]);

  useEffect(() => {
    if (
      !isReady ||
      usingSupabaseLogs ||
      loadedKey !== storageKey ||
      typeof window === "undefined"
    ) {
      return;
    }
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(logs));
    } catch {
      // Ignore storage errors
    }
  }, [logs, isReady, usingSupabaseLogs, loadedKey, storageKey]);

  const handleAddLog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!productName.trim() || !note.trim()) return;

    const cleanName = productName.trim();
    const cleanNote = note.trim();
    const cleanDay = Math.max(1, Number(dayNumber) || 1);
    const today = new Date().toISOString().slice(0, 10);

    const supabase = getSupabaseClient();
    if (authProvider === "supabase" && supabase && user) {
      try {
        const { data, error } = await supabase
          .from("track_logs")
          .insert({
            user_id: user.id,
            product_name: cleanName,
            day_number: cleanDay,
            log_date: today,
            note: cleanNote,
            feeling,
          })
          .select("id, product_name, day_number, log_date, note, feeling")
          .single();

        if (!error && data) {
          setLogs((prev) => [
            mapSupabaseTrackRow(data as SupabaseTrackRow),
            ...prev,
          ]);
          setUsingSupabaseLogs(true);
          setProductName("");
          setNote("");
          setSavedNotice(true);
          setTimeout(() => setSavedNotice(false), 3000);
          return;
        }
      } catch {
        // Fallback to local state if table is unavailable
      }
    }

    const newLog: TrackLog = {
      id: `log-${Date.now()}`,
      productName: cleanName,
      dayNumber: cleanDay,
      date: today,
      note: cleanNote,
      feeling,
    };
    setLogs((prev) => [newLog, ...prev]);
    setProductName("");
    setNote("");
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12 space-y-8">
      {/* Header & Mượt Reminder Banner */}
      <section className="rounded-3xl border border-[#dceee6] bg-white p-6 sm:p-8 shadow-2xs flex flex-col sm:flex-row items-center gap-5">
        <MascotAvatar mascotId="ca-sau" size="lg" className="!rounded-3xl" />
        <div className="flex-1 text-center sm:text-left space-y-2">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f2fbf7] border border-[#cde8dc] px-3 py-1 text-xs font-bold text-[#1e293b]">
              <BellRing className="h-3.5 w-3.5 text-[#f07b62]" />
              Nhắc nhở &amp; Hỏi thăm từ Mượt
            </span>
            {isReady && user ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#1e293b] px-3 py-1 text-[11px] font-semibold text-white">
                <User className="h-3 w-3 text-[#f07b62]" />
                {usingSupabaseLogs
                  ? `Đồng bộ Supabase · ${user.name}`
                  : `Đang lưu cho ${user.name}`}
              </span>
            ) : (
              <Link
                href="/dang-nhap"
                className="inline-flex items-center gap-1 rounded-full border border-[#cde8dc] bg-[#f2fbf7] px-3 py-1 text-[11px] font-semibold text-[#1e293b] hover:border-[#1e293b] transition-colors"
              >
                <User className="h-3 w-3 text-[#f07b62]" />
                Đăng nhập để lưu nhật ký theo tài khoản
              </Link>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1e293b]">
            {isReady && user
              ? `Hành trình chăm sóc da của ${user.name}`
              : "Theo dõi hành trình chăm sóc da của bạn"}
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Ghi lại ngày bắt đầu sử dụng sản phẩm, chụp ảnh hoặc mô tả cảm nhận sau 3 ngày – 7 ngày – 14 ngày để Mượt và Shark quan sát xem làn da có hợp không nhé!
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form ghi nhật ký theo dõi */}
        <form
          onSubmit={handleAddLog}
          className="lg:col-span-5 rounded-3xl border border-[#dceee6] bg-white p-6 shadow-2xs space-y-4"
        >
          <h2 className="text-base font-bold text-[#1e293b] flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-[#f07b62]" />
            Ghi nhận tình trạng hôm nay
          </h2>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Sản phẩm bạn đang sử dụng
            </label>
            <input
              type="text"
              required
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              placeholder="VD: Kem chống nắng Skin1004..."
              className="w-full rounded-xl border border-slate-200 bg-[#f2fbf7]/50 px-3.5 py-2.5 text-sm text-[#1e293b] focus:border-[#1e293b] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Ngày sử dụng thứ
              </label>
              <input
                type="number"
                min={1}
                value={dayNumber}
                onChange={(e) => setDayNumber(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-[#f2fbf7]/50 px-3.5 py-2.5 text-sm text-[#1e293b] focus:border-[#1e293b] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Phản ứng của da
              </label>
              <select
                value={feeling}
                onChange={(e) => setFeeling(e.target.value as TrackLog["feeling"])}
                className="w-full rounded-xl border border-slate-200 bg-[#f2fbf7]/50 px-3.5 py-2.5 text-sm text-[#1e293b] focus:border-[#1e293b] focus:bg-white focus:outline-none"
              >
                <option value="tot">Êm dịu / Hợp da</option>
                <option value="binh-thuong">Bình thường</option>
                <option value="kich-ung">Hơi châm chích / Đỏ</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Mô tả tình trạng da hôm nay
            </label>
            <textarea
              rows={3}
              required
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Da có đỡ dầu, bớt khô hay có dấu hiệu lạ nào không?"
              className="w-full rounded-xl border border-slate-200 bg-[#f2fbf7]/50 px-3.5 py-2.5 text-sm text-[#1e293b] focus:border-[#1e293b] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="rounded-xl border border-dashed border-[#cde8dc] bg-[#f2fbf7]/60 px-3.5 py-2.5 text-xs text-slate-500 flex items-center gap-2">
            <Camera className="h-4 w-4 text-[#1e293b] shrink-0" />
            <span>Tính năng tải ảnh so sánh theo ngày sẽ tự động lưu riêng trên thiết bị của bạn.</span>
          </div>

          {savedNotice && (
            <div className="flex items-center gap-2 rounded-xl bg-[#f2fbf7] border border-[#cde8dc] px-3 py-2 text-xs font-semibold text-[#1e293b]">
              <CheckCircle2 className="h-4 w-4 text-[#7bc47f]" />
              <span>Mượt đã lưu nhật ký hôm nay rồi nhé!</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#1e293b] py-2.5 text-sm font-bold text-white hover:bg-[#334155] transition-colors cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Lưu nhật ký theo dõi
          </button>
        </form>

        {/* Timeline nhật ký */}
        <div className="lg:col-span-7 space-y-3.5">
          <h2 className="text-base font-bold text-[#1e293b]">
            Nhật ký theo dõi gần đây ({logs.length})
          </h2>
          {logs.length === 0 ? (
            <div className="rounded-2xl border border-[#dceee6] bg-white p-8 text-center text-sm text-slate-500">
              Chưa có nhật ký nào — hãy ghi nhận ngày đầu tiên của bạn bên trái nhé!
            </div>
          ) : (
            logs.map((log) => (
              <article
                key={log.id}
                className="rounded-2xl border border-[#dceee6] bg-white p-5 shadow-2xs space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-[#1e293b] px-2.5 py-0.5 text-[11px] font-bold text-white">
                      Ngày {log.dayNumber}
                    </span>
                    <h3 className="text-sm font-bold text-[#1e293b]">
                      {log.productName}
                    </h3>
                  </div>
                  <span className="text-[11px] text-slate-400">{log.date}</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{log.note}</p>
                <span
                  className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    log.feeling === "tot"
                      ? "bg-emerald-50 text-emerald-700"
                      : log.feeling === "kich-ung"
                      ? "bg-rose-50 text-rose-700"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {log.feeling === "tot"
                    ? "Phản ứng tốt · Hợp da"
                    : log.feeling === "kich-ung"
                    ? "Cần lưu ý kích ứng — cân nhắc ngưng và hỏi bác sĩ"
                    : "Ổn định"}
                </span>
              </article>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
