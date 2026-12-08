"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  Star,
  CheckCircle2,
  Send,
  ShieldCheck,
  SearchCheck,
  HeartHandshake,
} from "lucide-react";
import { MASCOTS } from "@/data/mascots";
import { MascotAvatar } from "@/components/MascotAvatar";
import { SkintopiaStoryVideo } from "@/components/SkintopiaStoryVideo";

interface SiteFeedback {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

const INITIAL_WEB_FEEDBACKS: SiteFeedback[] = [
  {
    id: "wfb-1",
    name: "Minh Khuê",
    rating: 5,
    comment:
      "Thích nhất là trang web chia rõ 4 mục rất dễ tìm, không bị rối mắt hay quảng cáo seeding quá đà. Video câu chuyện của Mượt, Shark và Cự Cãi rất dễ thương!",
    date: "2026-12-01",
  },
  {
    id: "wfb-2",
    name: "Anh Tuấn",
    rating: 5,
    comment:
      "Mình thích cách Skintopia đọc từng thành phần và hỏi rõ dị ứng chứ không bán bừa. Mong web sớm có thêm nhiều hãng mỹ phẩm nội địa nữa nhé!",
    date: "2026-12-04",
  },
  {
    id: "wfb-3",
    name: "Thảo Nhi",
    rating: 5,
    comment:
      "Bong bóng chat Mượt kéo di chuyển đi chỗ khác được tiện lắm, mục Theo dõi giúp mình nhớ chụp ảnh da sau 2 tuần đổi sữa rửa mặt.",
    date: "2026-12-06",
  },
];

const STAFF_DETAILS: {
  id: "ca-sau" | "ca-map" | "cua";
  story: string;
  tasks: string[];
}[] = [
  {
    id: "ca-sau",
    story:
      "Từng tự ti vì làn da sần sùi thô ráp và từng bị Cự Cãi dụ mua hàng tồn kho. Nhờ Shark giúp tìm đúng sản phẩm khoa học, Mượt nay đã có làn da bóng mịn khỏe khoắn và luôn ở đây để lắng nghe bạn.",
    tasks: [
      "Chào đón & hỏi thăm nhu cầu (vấn đề da hoặc sản phẩm bạn đang tìm).",
      "Túc trực ở bong bóng chat kéo thả để chỉ đường & giải đáp 24/7.",
      "Đồng hành nhắc lịch và hỏi thăm ở mục Theo dõi.",
    ],
  },
  {
    id: "ca-map",
    story:
      "Người bạn thân thông minh của Mượt và là người sáng lập vùng đất Skintopia. Shark chỉ tin vào dữ liệu, logic và trải nghiệm thật — nói không với seeding bẩn.",
    tasks: [
      "Phân tích loại da & đối chiếu dữ liệu từ nhiều shop uy tín.",
      "Quy đổi giá/10ml-10g, chấm điểm tin cậy từ comment, tổng hợp ưu & nhược điểm.",
      "Kiểm tra dị ứng thành phần và cảnh báo xung đột khi dùng nhiều món cùng lúc.",
    ],
  },
  {
    id: "cua",
    story:
      "Từng là 'chuyên viên sale giàu kinh nghiệm' bên phe phản diện chuyên bán tồn kho bất chấp nhu cầu. Sau khi bị Shark bóc phốt, Cự Cãi đã hoàn lương và dùng chính kinh nghiệm đó để bảo vệ người dùng.",
    tasks: [
      "Soi ảnh tình trạng da và đọc kỹ từng dòng thành phần INCI.",
      "Phát hiện chiêu trò seeding bẩn và thành phần dễ gây kích ứng.",
      "Nhắc bạn đi khám bác sĩ da liễu thật khi có dấu hiệu bệnh lý nặng.",
    ],
  },
];

export function IntroView() {
  const [feedbacks, setFeedbacks] = useState<SiteFeedback[]>(INITIAL_WEB_FEEDBACKS);
  const [authorName, setAuthorName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;

    const newItem: SiteFeedback = {
      id: `wfb-${Date.now()}`,
      name: authorName.trim() || "Người ghé thăm Skintopia",
      rating,
      comment: comment.trim(),
      date: new Date().toISOString().slice(0, 10),
    };

    setFeedbacks((prev) => [newItem, ...prev]);
    setAuthorName("");
    setComment("");
    setRating(5);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4500);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12 space-y-14">
      {/* 1. HERO + SLOGAN + INTERACTIVE STORY VIDEO */}
      <section className="space-y-6">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#dceee6] px-4 py-1 text-xs font-bold text-[#1e293b] shadow-2xs">
            <Sparkles className="h-3.5 w-3.5 text-[#f07b62]" />
            Chào mừng đến với Skintopia
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1e293b] leading-[1.15]">
            Skintopia – nơi cả bạn và làn da đều được{" "}
            <span className="text-[#f07b62]">lắng nghe và thấu hiểu</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Cá nhân hóa lựa chọn mỹ phẩm cho từng người dùng, giúp bạn không còn hoang mang trước quá nhiều seeding bẩn và hiểu rõ từng dòng thành phần trước khi mua.
          </p>
        </div>

        {/* Short Story Video featuring Mượt, Cự Cãi, Shark + Road-trip to Skintopia */}
        <SkintopiaStoryVideo />

        {/* Core Mission Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="rounded-2xl border border-[#dceee6] bg-white p-5 space-y-1.5">
            <HeartHandshake className="h-5 w-5 text-[#7bc47f]" />
            <h2 className="text-sm font-bold text-[#1e293b]">
              Cá nhân hóa cho từng user
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Mỗi làn da và túi tiền đều khác nhau — từ kem chống nắng, dưỡng môi hằng ngày đến các vấn đề da liễu chuyên biệt.
            </p>
          </div>
          <div className="rounded-2xl border border-[#dceee6] bg-white p-5 space-y-1.5">
            <ShieldCheck className="h-5 w-5 text-[#f07b62]" />
            <h2 className="text-sm font-bold text-[#1e293b]">
              Không hoang mang vì seeding bẩn
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Đánh giá khách quan từ tỷ lệ người mua xác minh, tổng hợp rõ cả ưu điểm lẫn nhược điểm trước khi bạn quyết định.
            </p>
          </div>
          <div className="rounded-2xl border border-[#dceee6] bg-white p-5 space-y-1.5">
            <SearchCheck className="h-5 w-5 text-[#1e293b]" />
            <h2 className="text-sm font-bold text-[#1e293b]">
              Đọc kỹ từng thành phần mỹ phẩm
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Phân tích bảng INCI dễ hiểu, kiểm tra dị ứng thành phần cá nhân và cảnh báo khi dùng nhiều món cùng lúc.
            </p>
          </div>
        </div>
      </section>

      {/* 2. 3 NHÂN VIÊN & CÔNG VIỆC CỦA TỪNG NHÂN VIÊN */}
      <section className="space-y-6">
        <div className="text-center max-w-xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-[#f07b62]">
            Đội ngũ Skintopia
          </span>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#1e293b]">
            3 Nhân viên &amp; Công việc của từng bạn
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {STAFF_DETAILS.map((staff) => {
            const m = MASCOTS[staff.id];
            return (
              <article
                key={staff.id}
                className="rounded-3xl border border-[#dceee6] bg-white p-6 shadow-2xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-col items-center text-center">
                    <MascotAvatar mascotId={staff.id} size="lg" className="!rounded-3xl" />
                    <span
                      className={`mt-4 inline-flex rounded-full px-3 py-0.5 text-[11px] font-bold ${m.badgeBg}`}
                    >
                      {m.name} ({m.species})
                    </span>
                    <p className="mt-2 text-xs font-bold text-[#1e293b]">
                      {m.role}
                    </p>
                  </div>

                  <p className="mt-3 text-xs text-slate-600 leading-relaxed">
                    {staff.story}
                  </p>

                  <div className="mt-4 pt-3 border-t border-slate-100">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-slate-400 mb-2">
                      Công việc phụ trách:
                    </p>
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {staff.tasks.map((task, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#1e293b] shrink-0" />
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. HƯỚNG DẪN SỬ DỤNG TRANG WEB */}
      <section className="rounded-3xl border border-[#dceee6] bg-white p-6 sm:p-8 shadow-2xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#f07b62]">
              Hướng dẫn nhanh
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-[#1e293b]">
              Cách sử dụng Skintopia chỉ trong 4 mục
            </h2>
          </div>
          <Link
            href="/tu-van"
            className="inline-flex items-center gap-2 rounded-full bg-[#1e293b] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#334155] transition-colors w-fit"
          >
            Vào mục Tư vấn ngay
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl bg-[#f2fbf7] border border-[#dceee6] p-4 space-y-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-xl bg-[#1e293b] text-xs font-bold text-white">
              1
            </span>
            <h3 className="text-sm font-bold text-[#1e293b]">Giới thiệu</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Xem câu chuyện Skintopia, làm quen 3 nhân viên và gửi góp ý giúp trang web hoàn thiện hơn.
            </p>
          </div>

          <div className="rounded-2xl bg-[#f2fbf7] border border-[#dceee6] p-4 space-y-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-xl bg-[#f07b62] text-xs font-bold text-white">
              2
            </span>
            <h3 className="text-sm font-bold text-[#1e293b]">Tư vấn (Mục chính)</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Kể cho Mượt vấn đề da hoặc món bạn cần tìm, chụp ảnh nếu cần, chọn ngân sách và kiểm tra dị ứng thành phần.
            </p>
          </div>

          <div className="rounded-2xl bg-[#f2fbf7] border border-[#dceee6] p-4 space-y-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-xl bg-[#7bc47f] text-xs font-bold text-white">
              3
            </span>
            <h3 className="text-sm font-bold text-[#1e293b]">Theo dõi</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Ghi nhận ngày dùng sản phẩm, cập nhật ảnh/cảm nhận tiến triển làn da và nhận nhắc nhở hỏi thăm.
            </p>
          </div>

          <div className="rounded-2xl bg-[#f2fbf7] border border-[#dceee6] p-4 space-y-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-xl bg-[#244855] text-xs font-bold text-white">
              4
            </span>
            <h3 className="text-sm font-bold text-[#1e293b]">Giỏ hàng</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Xem lại các món đã chọn, so sánh tổng ngân sách và cân nhắc kỹ trước khi quyết định mua.
            </p>
          </div>
        </div>
      </section>

      {/* 4. FEEDBACK VỀ TRANG WEB (CẢ 3 NHÂN VIÊN MỜI NHẬN XÉT & ĐÓN NHẬN GÓP Ý) */}
      <section className="space-y-6">
        <div className="rounded-3xl border border-[#dceee6] bg-white p-6 sm:p-8 shadow-2xs flex flex-col md:flex-row items-center gap-6">
          <div className="flex items-center -space-x-3 shrink-0">
            <MascotAvatar mascotId="ca-sau" size="md" className="!rounded-full border-2 border-white" />
            <MascotAvatar mascotId="ca-map" size="md" className="!rounded-full border-2 border-white" />
            <MascotAvatar mascotId="cua" size="md" className="!rounded-full border-2 border-white" />
          </div>
          <div className="text-center md:text-left space-y-1.5">
            <span className="inline-flex rounded-full bg-[#f2fbf7] border border-[#dceee6] px-3 py-0.5 text-[11px] font-bold text-[#1e293b]">
              Mượt · Shark · Cự Cãi lắng nghe bạn
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1e293b]">
              Nhận xét &amp; Đánh giá trải nghiệm về trang web Skintopia
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Đây là mục góp ý dành riêng cho <strong>trang web Skintopia</strong> (không phải review sản phẩm). Mượt, Shark và Cự Cãi rất mong nhận được đánh giá sao và những góp ý thẳng thắn của bạn về các điểm còn thiếu sót — tụi mình cam kết lắng nghe và khắc phục từng ngày!
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Website Reviews List */}
          <div className="lg:col-span-7 space-y-3.5">
            {feedbacks.map((fb) => (
              <div
                key={fb.id}
                className="rounded-2xl border border-[#dceee6] bg-white p-5 shadow-2xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-bold text-[#1e293b]">{fb.name}</p>
                  <span className="text-[11px] text-slate-400">{fb.date}</span>
                </div>
                <div className="mt-1.5 flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-3.5 w-3.5 ${
                        i < fb.rating
                          ? "fill-amber-400 text-amber-400"
                          : "text-slate-200"
                      }`}
                    />
                  ))}
                </div>
                <p className="mt-2.5 text-sm text-slate-700 leading-relaxed">
                  {fb.comment}
                </p>
              </div>
            ))}
          </div>

          {/* Website Feedback Form */}
          <form
            onSubmit={handleSubmitFeedback}
            className="lg:col-span-5 rounded-3xl border border-[#dceee6] bg-white p-6 shadow-2xs space-y-4"
          >
            <h3 className="text-base font-bold text-[#1e293b]">
              Gửi đánh giá của bạn cho Skintopia
            </h3>

            <div>
              <label
                htmlFor="web-fb-name"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Tên của bạn (tùy chọn)
              </label>
              <input
                id="web-fb-name"
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="Ví dụ: Ngọc Anh"
                className="w-full rounded-xl border border-slate-200 bg-[#f2fbf7]/50 px-3.5 py-2.5 text-sm text-[#1e293b] focus:border-[#1e293b] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                Đánh giá trải nghiệm trang web
              </span>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setRating(num)}
                    aria-label={`${num} sao`}
                    className="p-1 cursor-pointer"
                  >
                    <Star
                      className={`h-6 w-6 transition-colors ${
                        num <= rating
                          ? "fill-amber-400 text-amber-400"
                          : "text-slate-200 hover:text-amber-300"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="web-fb-comment"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Điều bạn thích hoặc điều Skintopia cần khắc phục
              </label>
              <textarea
                id="web-fb-comment"
                rows={4}
                required
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Ví dụ: Giao diện dễ dùng, nhưng mình mong có thêm..."
                className="w-full rounded-xl border border-slate-200 bg-[#f2fbf7]/50 px-3.5 py-2.5 text-sm text-[#1e293b] focus:border-[#1e293b] focus:bg-white focus:outline-none"
              />
            </div>

            {submitted && (
              <div className="flex items-start gap-2 rounded-xl bg-[#f2fbf7] border border-[#cde8dc] px-3.5 py-2.5 text-xs font-semibold text-[#1e293b]">
                <CheckCircle2 className="h-4 w-4 text-[#7bc47f] shrink-0 mt-0.5" />
                <span>
                  Mượt, Shark và Cự Cãi cảm ơn góp ý của bạn rất nhiều! Tụi mình sẽ ghi nhận và cải thiện Skintopia tốt hơn mỗi ngày.
                </span>
              </div>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#1e293b] py-2.5 text-sm font-bold text-white hover:bg-[#334155] transition-colors cursor-pointer"
            >
              <Send className="h-4 w-4" />
              Gửi nhận xét về trang web
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
