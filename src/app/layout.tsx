import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";
import { CrocodileChatWidget } from "@/components/CrocodileChatWidget";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam-pro",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Skintopia – Nơi cả bạn và làn da đều được lắng nghe và thấu hiểu",
  description:
    "Skintopia cá nhân hóa lựa chọn mỹ phẩm cho từng người dùng cùng Mượt, Shark và Cự Cãi — nói không với seeding bẩn, đọc kỹ từng thành phần.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={beVietnamPro.variable}>
      <body className="min-h-screen flex flex-col bg-[#f2fbf7] text-[#1e293b]">
        <AuthProvider>
          <CartProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <CrocodileChatWidget />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
