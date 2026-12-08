export function formatVND(amount: number): string {
  return new Intl.NumberFormat("vi-VN").format(amount) + "đ";
}

/**
 * Tính giá quy đổi trên mỗi 10ml hoặc 10g dựa vào chuỗi dung tích (VD: "40ml", "250g").
 */
export function formatPricePer10Unit(price: number, volume: string): string {
  const match = volume.trim().toLowerCase().match(/^(\d+(?:\.\d+)?)\s*(ml|g)$/);
  if (!match) return `${formatVND(price)} / ${volume}`;
  const amount = parseFloat(match[1]);
  const unit = match[2];
  if (!amount || amount <= 0) return `${formatVND(price)} / ${volume}`;
  const per10 = Math.round((price / amount) * 10);
  return `${formatVND(per10)} / 10${unit}`;
}

export function normalizeVietnamese(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
