import type { Metadata } from "next";
import { IBM_Plex_Sans_Thai } from "next/font/google";
import "./globals.css";

const ibmPlexSansThai = IBM_Plex_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "RANGER STORE — ร้านขายไอดี LINE RANGERS อัตโนมัติ",
  description: "ระบบซื้อขายไอดีเกม LINE RANGERS อัตโนมัติ 24 ชม. ส่งรหัสทันที",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body className={`${ibmPlexSansThai.className} bg-[#09070F] text-slate-100 antialiased`}>
        {children}
      </body>
    </html>
  );
}