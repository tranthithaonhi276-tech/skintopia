"use client";

import Link from "next/link";
import { ShoppingBag, ArrowRight, Sparkles } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatVND, formatPricePer10Unit } from "@/lib/format";
import { MascotAvatar } from "@/components/MascotAvatar";

export default function CartPage() {
  const { items, totalCount, openCart } = useCart();
  const totalAmount = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1e293b]">
            Giỏ hàng &amp; Cân nhắc lựa chọn ({totalCount})
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Xem lại các sản phẩm bạn đã chọn, so sánh tổng ngân sách và cân nhắc kỹ trước khi quyết định mua.
          </p>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="rounded-3xl border border-[#dceee6] bg-white p-10 text-center space-y-4 shadow-2xs">
          <div className="flex justify-center">
            <MascotAvatar mascotId="ca-map" size="lg" className="!rounded-3xl" />
          </div>
          <h2 className="text-lg font-bold text-[#1e293b]">
            Giỏ hàng của bạn đang trống
          </h2>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Hãy ghé mục Tư vấn để Mượt, Shark và Cự Cãi gợi ý sản phẩm hợp da &amp; hợp túi tiền cho bạn nhé!
          </p>
          <Link
            href="/tu-van"
            className="inline-flex items-center gap-2 rounded-2xl bg-[#1e293b] px-6 py-3 text-sm font-bold text-white hover:bg-[#334155] transition-colors"
          >
            <Sparkles className="h-4 w-4 text-[#f07b62]" />
            Sang mục Tư vấn ngay
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map(({ product, quantity }) => (
            <div
              key={product.id}
              className="rounded-2xl border border-[#dceee6] bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs"
            >
              <div>
                <p className="text-xs font-semibold text-[#f07b62]">
                  {product.brand} · {product.volume} ·{" "}
                  {formatPricePer10Unit(product.price, product.volume)}
                </p>
                <h3 className="text-base font-bold text-[#1e293b] mt-0.5">
                  {product.name}
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Số lượng: <strong>{quantity}</strong> · Trust Score:{" "}
                  <strong>{product.trustScore.score}%</strong>
                </p>
              </div>
              <div className="text-right">
                <p className="text-lg font-extrabold text-[#1e293b]">
                  {formatVND(product.price * quantity)}
                </p>
              </div>
            </div>
          ))}

          <div className="rounded-3xl border border-[#dceee6] bg-white p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-xs text-slate-500">Tổng chi phí dự kiến</p>
              <p className="text-2xl font-extrabold text-[#1e293b]">
                {formatVND(totalAmount)}
              </p>
            </div>
            <button
              type="button"
              onClick={openCart}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#1e293b] px-6 py-3 text-sm font-bold text-white hover:bg-[#334155] transition-colors cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4 text-[#f07b62]" />
              Chỉnh sửa số lượng &amp; Đặt hàng
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
