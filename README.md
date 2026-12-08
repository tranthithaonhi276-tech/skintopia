# DermaAI – Nền tảng Tư vấn Dược Mỹ Phẩm & Hỗ trợ Nhận diện Vấn đề Da liễu

Ứng dụng web **DermaAI** được xây dựng bằng **Next.js (App Router) + TypeScript + Tailwind CSS + Lucide React**, hỗ trợ chẩn đoán đa phương thức (hình ảnh vùng da + mô tả văn bản + nhóm bệnh lý + ngân sách VNĐ), minh bạch bảng thành phần INCI, chấm điểm độ tin cậy **Trust Score** và tra cứu **Thư viện da liễu**.

---

## Tính năng nổi bật

- **Chẩn đoán đa phương thức với Gemini 2.5 Flash Vision:** Tải ảnh vùng da + mô tả triệu chứng để AI phân tích và trả về JSON có cấu trúc (`detectedIssues`, `severityLevel`, `isMedicalCondition`, `explanation`, `recommendedIngredients`, `ingredientsToAvoid`, `matchedConditionTags`, `medicalDisclaimer`).
- **Tự động Fallback an toàn:** Nếu chưa cấu hình `GEMINI_API_KEY`, ứng dụng tự động chuyển sang chế độ **Mock AI thông minh** để chạy mượt ngay lập tức mà không bị lỗi.
- **Đối chiếu & Xếp hạng sản phẩm thông minh:** Khớp hoạt chất khuyên dùng, nhóm tình trạng da và mức ngân sách (VNĐ) kèm lời giải thích cụ thể vì sao từng sản phẩm phù hợp.
- **Chỉ số Trust Score (0–100%) & Thư viện da liễu:** Tổng hợp điểm sao, tỷ lệ người mua đã xác minh, ưu/nhược điểm từ feedback và cẩm nang tra cứu nhanh cho nấm da đầu, nấm tay/tổ đỉa, nứt nẻ gót chân, viêm da cơ địa.

---

## Cài đặt & Chạy dự án

```bash
npm install
npm run dev
```

Mở trình duyệt và truy cập: http://localhost:3000

---

## Cách kích hoạt Gemini AI thật (Vision + Text)

1. Tạo API Key tại [Google AI Studio](https://aistudio.google.com/apikey).
2. Sao chép file `.env.example` thành `.env.local` ở thư mục gốc của dự án:
   ```bash
   cp .env.example .env.local
   ```
   *(Hoặc trên Windows PowerShell: `Copy-Item .env.example .env.local`)*
3. Mở file `.env.local` và dán API Key của bạn vào biến `GEMINI_API_KEY`:
   ```env
   GEMINI_API_KEY=AIzaSy...your_actual_api_key...
   ```
4. Khởi động lại server phát triển (`npm run dev`). Khi phân tích da, giao diện sẽ hiển thị huy hiệu **Gemini 2.5 Flash AI**.

> **Lưu ý bảo mật:** File `.env.local` đã được đưa vào `.gitignore` (`.env*`) nên API Key của bạn sẽ không bị đẩy lên Git và chỉ chạy an toàn ở backend (`/api/analyze`).

---

## Kết nối Đăng ký / Đăng nhập với Supabase

Skintopia đã tích hợp sẵn `@supabase/supabase-js` cho hệ thống Đăng ký / Đăng nhập, Hồ sơ làn da và Nhật ký Theo dõi (và tự động fallback về chế độ lưu cục bộ trình duyệt nếu chưa dán biến môi trường).

### Cách 1: Nối nhanh trực tiếp từ Vercel Dashboard
1. Vào trang quản trị dự án trên Vercel → chọn tab **Storage** (hoặc **Integrations**) → chọn **Supabase** để tạo & liên kết database cho dự án.
2. Vercel sẽ tự động thêm `NEXT_PUBLIC_SUPABASE_URL` và `NEXT_PUBLIC_SUPABASE_ANON_KEY` vào **Environment Variables**.
3. Bấm **Redeploy** (hoặc chạy `npx vercel --prod --yes`).

### Cách 2: Tạo project miễn phí trên Supabase.com
1. Tạo project mới tại [https://supabase.com](https://supabase.com).
2. Vào **Project Settings → API**, sao chép **Project URL** và **anon / public key** (hoặc Publishable key).
3. Dán vào `.env.local` (khi chạy local) và vào **Vercel → Settings → Environment Variables** (khi chạy online):
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-or-publishable-key
   ```

### Tạo bảng dữ liệu trong Supabase (Khuyến nghị)
1. Mở **SQL Editor** trên Supabase Dashboard.
2. Dán toàn bộ nội dung file `supabase/schema.sql` và bấm **Run** để tạo bảng `profiles` (hồ sơ làn da + dị ứng) và `track_logs` (nhật ký theo dõi) có bật bảo mật Row Level Security (RLS).
   *(Lưu ý: Đăng ký, Đăng nhập và lưu hồ sơ qua `user_metadata` vẫn hoạt động ngay cả trước khi chạy file SQL).*

