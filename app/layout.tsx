// app/layout.tsx
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "MRT Supplier Co., Ltd. | Bearings & Filters",
  description:
    "MRT Supplier จัดจำหน่ายตลับลูกปืน NTN ฟิลเตอร์ Donaldson และ MANN-FILTER สำหรับโรงงาน เครื่องจักร และงานซ่อมบำรุง",
  metadataBase: new URL("https://www.mrt-supplier.com"),
  openGraph: {
    title: "MRT Supplier | Industrial Bearings & Filters",
    description:
      "จำหน่าย NTN Bearings, Donaldson Filters, MANN-FILTER และอะไหล่อุตสาหกรรมครบวงจร สำหรับโรงงาน เครื่องจักร และงานซ่อมบำรุง",
    type: "website",
    url: "https://www.mrt-supplier.com",
  },
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="th" className={inter.variable}>
      <body className="mrt-body">
        <div id="top" className="mrt-page">
          {children}
        </div>
      </body>
    </html>
  );
}
