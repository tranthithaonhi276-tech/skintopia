"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { X, Send, Sparkles, GripHorizontal } from "lucide-react";
import { MascotAvatar } from "@/components/MascotAvatar";
import { normalizeVietnamese } from "@/lib/format";

interface ChatMessage {
  id: string;
  sender: "croc" | "user";
  text: string;
  actionLink?: { href: string; label: string };
}

const QUICK_QUESTIONS = [
  "Tôi thuộc loại da gì?",
  "Mỹ phẩm da dầu có dùng cho da khô được không?",
  "Dưỡng môi có màu loại nào tốt?",
  "Nước tẩy trang cho da nhạy cảm?",
];

function generateCrocReply(input: string): {
  text: string;
  actionLink?: { href: string; label: string };
} {
  const q = normalizeVietnamese(input);

  if (q.includes("loai da") || q.includes("da gi")) {
    return {
      text: "Bạn có thể làm bài test nhanh 3 câu ngay tại mục 'Test loại da & Hỏi đáp' để biết mình là da dầu, da khô, hỗn hợp hay nhạy cảm chỉ trong 20 giây nhé!",
      actionLink: { href: "/?mode=quiz", label: "Làm bài test loại da ngay" },
    };
  }

  if (q.includes("da dau") && q.includes("da kho")) {
    return {
      text: "Thông thường KHÔNG nên dùng sản phẩm dành riêng cho da dầu (nhiều chất kiềm dầu, BHA mạnh, tạo bọt cao) cho da khô vì dễ gây căng rát và bong tróc. Ngược lại, các sản phẩm cấp ẩm dịu nhẹ (HA, B5, Ceramide) có thể dùng linh hoạt cho nhiều loại da hơn!",
    };
  }

  if (q.includes("moi") || q.includes("son duong")) {
    return {
      text: "Nếu môi khô nứt nhiều, ưu tiên dưỡng môi chứa Petrolatum, Shea Butter hoặc dầu dừa nguyên chất. Nếu muốn tươi tắn tự nhiên hằng ngày, chọn son dưỡng có màu nhẹ kèm dưỡng ẩm (như Vaseline Rosy Lips hoặc dòng có SPF ban ngày) nha!",
      actionLink: { href: "/?mode=everyday&cat=duong-moi", label: "Xem gợi ý Dưỡng môi" },
    };
  }

  if (q.includes("tay trang") || q.includes("micellar")) {
    return {
      text: "Với da nhạy cảm hoặc chỉ dùng kem chống nắng, bạn nên chọn nước tẩy trang Micellar không cồn, không hương liệu (như Bioderma nắp hồng). Nếu có trang điểm chống nước đậm, ưu tiên loại 2 lớp dầu-nước để sạch sâu mà không cần chà xát mạnh.",
      actionLink: { href: "/?mode=everyday&cat=tay-trang", label: "Xem gợi ý Tẩy trang" },
    };
  }

  if (q.includes("chong nang") || q.includes("kcn")) {
    return {
      text: "Kem chống nắng tốt nhất là loại bạn thấy dễ chịu để thoa đủ lượng mỗi ngày! Da dầu ưu tiên dạng sữa/gel thấm ráo; da khô/nhạy cảm ưu tiên dạng kem ẩm mịn hoặc thuần vật lý.",
      actionLink: { href: "/?mode=everyday&cat=chong-nang", label: "Xem gợi ý Kem chống nắng" },
    };
  }

  if (q.includes("anh") || q.includes("bao mat")) {
    return {
      text: "Ảnh vùng da bạn tải lên chỉ dùng để AI phân tích tại thời điểm quét và được xóa tự động ngay sau đó, không lưu trữ trên máy chủ nhé!",
    };
  }

  return {
    text: "Sấu nghe rồi nè! Bạn có thể kéo thả bong bóng của Sấu đi chỗ khác nếu vướng màn hình, hoặc bấm vào mục 'Tìm mỹ phẩm hằng ngày' / 'Test loại da' để chọn sản phẩm hợp túi tiền nha!",
    actionLink: { href: "/", label: "Về trang khám phá" },
  };
}

export function CrocodileChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "croc",
      text: "Chào bạn! Mình là Mượt của Skintopia đây ✨ Bạn đang gặp vấn đề gì hay cần tìm sản phẩm nào cứ nhắn Mượt, hoặc kéo bong bóng của Mượt sang góc khác nếu vướng nha!",
    },
  ]);

  // Draggable offset state (relative to bottom-5 right-5)
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{
    dragging: boolean;
    moved: boolean;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  }>({
    dragging: false,
    moved: false,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
  });

  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      dragging: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      originX: offset.x,
      originY: offset.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!dragRef.current.dragging) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      dragRef.current.moved = true;
    }
    // Keep within reasonable screen bounds
    const nextX = Math.min(12, Math.max(-(window.innerWidth - 160), dragRef.current.originX + dx));
    const nextY = Math.min(12, Math.max(-(window.innerHeight - 120), dragRef.current.originY + dy));
    setOffset({ x: nextX, y: nextY });
  };

  const handlePointerUp = () => {
    const wasMoved = dragRef.current.moved;
    dragRef.current.dragging = false;
    if (!wasMoved) {
      setIsOpen((prev) => !prev);
    }
  };

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: trimmed,
    };
    const reply = generateCrocReply(trimmed);
    const botMsg: ChatMessage = {
      id: `c-${Date.now() + 1}`,
      sender: "croc",
      text: reply.text,
      actionLink: reply.actionLink,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  return (
    <div
      style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
      className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 touch-none"
    >
      {/* Chat Popover */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Khung chat Nhân viên Cá Sấu"
          className="w-[calc(100vw-2.5rem)] max-w-sm rounded-3xl border border-[#dceee6] bg-white shadow-2xl overflow-hidden flex flex-col touch-auto"
        >
          <div className="flex items-center justify-between gap-2.5 bg-[#1e293b] px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <MascotAvatar mascotId="ca-sau" size="sm" className="!h-9 !w-9 !rounded-full" />
              <div>
                <p className="text-sm font-bold leading-tight">Mượt (Skintopia)</p>
                <p className="text-[11px] text-emerald-300 flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Luôn lắng nghe bạn
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Đóng khung chat"
              className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div
            ref={scrollRef}
            className="max-h-72 overflow-y-auto bg-[#f2fbf7] p-4 space-y-3"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-[#1e293b] text-white rounded-br-sm"
                      : "bg-white border border-[#dceee6] text-slate-700 rounded-bl-sm shadow-2xs"
                  }`}
                >
                  <p>{msg.text}</p>
                  {msg.actionLink && (
                    <Link
                      href={msg.actionLink.href}
                      onClick={() => setIsOpen(false)}
                      className="mt-2 inline-flex items-center gap-1 rounded-lg bg-[#f2fbf7] border border-[#cde8dc] px-2.5 py-1 text-[11px] font-bold text-[#1e293b] hover:bg-[#e1f5ec] transition-colors"
                    >
                      <Sparkles className="h-3 w-3 text-[#f07b62]" />
                      {msg.actionLink.label}
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-slate-100 bg-white px-3.5 py-2.5">
            <div className="flex flex-wrap gap-1.5">
              {QUICK_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendMessage(q)}
                  className="rounded-full bg-[#f2fbf7] border border-[#dceee6] hover:bg-[#e1f5ec] px-2.5 py-1 text-[11px] font-medium text-[#1e293b] transition-colors cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-slate-100 bg-white px-3.5 py-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Hỏi Cá Sấu bất kỳ điều gì..."
              className="flex-1 rounded-xl border border-slate-200 bg-[#f2fbf7]/60 px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#1e293b] focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Gửi tin nhắn"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#1e293b] text-white hover:bg-[#334155] transition-colors cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Draggable Floating Crocodile Bubble */}
      <button
        type="button"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        title="Bấm để mở chat · Kéo để di chuyển"
        aria-label="Mở khung chat Nhân viên Cá Sấu (có thể kéo di chuyển)"
        className="group relative flex items-center gap-2 rounded-full bg-white p-1.5 pr-3.5 border border-[#cde8dc] shadow-lg shadow-slate-900/10 hover:border-[#7bc47f] hover:shadow-xl transition-shadow cursor-grab active:cursor-grabbing select-none"
      >
        <MascotAvatar mascotId="ca-sau" size="sm" className="!h-12 !w-12 !rounded-full" />
        <div className="text-left">
          <p className="text-xs font-bold text-[#1e293b] leading-tight">
            Hỏi Mượt
          </p>
          <p className="text-[10px] text-slate-400 flex items-center gap-0.5">
            <GripHorizontal className="h-3 w-3" />
            Kéo di chuyển
          </p>
        </div>
      </button>
    </div>
  );
}
