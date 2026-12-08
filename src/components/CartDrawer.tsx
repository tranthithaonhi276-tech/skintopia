"use client";

import { useState } from "react";
import {
  X,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { RankedProduct } from "@/types/derma";
import { formatVND, formatPricePer10Unit } from "@/lib/format";
import { MascotAvatar } from "@/components/MascotAvatar";

export interface CartItem {
  product: RankedProduct;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [orderCompleted, setOrderCompleted] = useState(false);

  if (!isOpen) return null;

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    setOrderCompleted(true);
    onClearCart();
  };

  const handleClose = () => {
    setOrderCompleted(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Giỏ hàng DermaAI"
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/45 backdrop-blur-xs"
      onClick={handleClose}
    >
      <div
        className="relative flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-teal-600" />
            <h2 className="text-base font-bold text-slate-900">
              Giỏ hàng của bạn ({totalCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Đóng giỏ hàng"
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {orderCompleted ? (
            <div className="flex flex-col items-center justify-center text-center py-8 space-y-4">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
                Đặt hàng thành công!
              </div>
              <MascotAvatar mascotId="ca-sau" size="lg" />
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 max-w-xs">
                <p className="text-xs font-bold text-emerald-800 mb-1">
                  Chuyên viên Cá Sấu nhắn gửi:
                </p>
                <p className="text-sm text-emerald-950 leading-relaxed">
                  &ldquo;Chúc bạn sớm tạm biệt nỗi lo về da nha! Kiên trì chăm sóc rồi da cũng bóng loáng như lưng Sấu!&rdquo;
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="mt-2 inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-teal-700 transition-colors cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Quay lại trang chủ
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center py-14 space-y-3">
              <MascotAvatar mascotId="ca-map" size="md" />
              <p className="text-sm font-semibold text-slate-800">
                Giỏ hàng đang trống
              </p>
              <p className="text-xs text-slate-500 max-w-xs">
                Bạn có thể thêm lẻ từng sản phẩm hoặc thêm cả Combo liệu trình do Cá Mập đề xuất sau khi phân tích da.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-3.5 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-teal-700">
                        {product.brand} · {product.volume}
                      </p>
                      <h3 className="text-sm font-bold text-slate-900 line-clamp-2">
                        {product.name}
                      </h3>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Đơn giá quy đổi:{" "}
                        <strong className="text-slate-700">
                          {formatPricePer10Unit(product.price, product.volume)}
                        </strong>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(product.id)}
                      aria-label={`Xóa ${product.name}`}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <div className="inline-flex items-center rounded-xl border border-slate-200 bg-white">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, -1)}
                        className="p-1.5 text-slate-600 hover:text-teal-700 cursor-pointer"
                        aria-label="Giảm số lượng"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="px-3 text-xs font-bold text-slate-800">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, 1)}
                        className="p-1.5 text-slate-600 hover:text-teal-700 cursor-pointer"
                        aria-label="Tăng số lượng"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <span className="text-sm font-bold text-teal-700">
                      {formatVND(product.price * quantity)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Checkout */}
        {!orderCompleted && items.length > 0 && (
          <div className="border-t border-slate-100 bg-white p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-600">
                Tổng tạm tính:
              </span>
              <span className="text-xl font-extrabold text-teal-700">
                {formatVND(totalAmount)}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full rounded-2xl bg-gradient-to-r from-teal-600 to-emerald-600 py-3 text-sm font-bold text-white shadow-md shadow-teal-600/20 hover:from-teal-700 hover:to-emerald-700 transition-all cursor-pointer"
            >
              Đặt hàng ngay ({totalCount} sản phẩm)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
