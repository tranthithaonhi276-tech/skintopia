export type MascotId = "cua" | "ca-map" | "ca-sau";

export interface MascotProfile {
  id: MascotId;
  name: string;
  species: string;
  role: string;
  shortTag: string;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  badgeBg: string;
  greetingDefault: string;
}

/**
 * Bộ 3 Nhân viên Linh vật chính thức của Skintopia:
 * - Cự Cãi (Cua): Từng là sale phản diện chuyên bán tồn kho, nay hoàn lương chuyên soi thành phần & bóc seeding bẩn.
 * - Shark (Cá Mập): Bạn thân thông minh của Mượt, người sáng lập Skintopia, phân tích logic, giá/10ml & độ tin cậy.
 * - Mượt (Cá Sấu): Từng tự ti vì da sần sùi, nay da bóng mịn khỏe khoắn, luôn lắng nghe & đồng hành cùng user.
 */
export const MASCOTS: Record<MascotId, MascotProfile> = {
  cua: {
    id: "cua",
    name: "Cự Cãi",
    species: "Cua",
    role: "Soi bảng thành phần & Chặn seeding bẩn",
    shortTag: "Đanh đá đáng yêu · Kính lúp soi INCI",
    accentBg: "bg-orange-50/80",
    accentBorder: "border-orange-200",
    accentText: "text-orange-950",
    badgeBg: "bg-[#f07b62] text-white",
    greetingDefault:
      "Đưa bảng thành phần và tình trạng da đây, Cự Cãi soi từng dòng xem có gì cần tránh hay không nhé!",
  },
  "ca-map": {
    id: "ca-map",
    name: "Shark",
    species: "Cá Mập",
    role: "Phân tích khoa học, Giá/10ml & Độ tin cậy",
    shortTag: "Thông minh · Phân tích logic",
    accentBg: "bg-sky-50/80",
    accentBorder: "border-sky-200",
    accentText: "text-sky-950",
    badgeBg: "bg-[#1e293b] text-white",
    greetingDefault:
      "Shark đã đối chiếu dữ liệu thành phần, giá quy đổi trên mỗi 10ml/10g và điểm tin cậy từ comment thực tế cho bạn.",
  },
  "ca-sau": {
    id: "ca-sau",
    name: "Mượt",
    species: "Cá Sấu",
    role: "Lắng nghe nhu cầu, Hướng dẫn & Đồng hành",
    shortTag: "Thân thiện · Da bóng mịn",
    accentBg: "bg-emerald-50/80",
    accentBorder: "border-emerald-200",
    accentText: "text-emerald-950",
    badgeBg: "bg-[#7bc47f] text-white",
    greetingDefault:
      "Chào bạn! Mình là Mượt đây — bạn đang gặp vấn đề gì hay đang cần tìm sản phẩm nào cứ kể Mượt nghe nhé!",
  },
};
