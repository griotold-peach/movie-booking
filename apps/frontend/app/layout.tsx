import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "./components/Navbar";

export const metadata: Metadata = {
  title: "CineBook - 영화 예매",
  description: "영화 예매 시스템 - 좌석 선택부터 결제까지",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        <Navbar />
        <main className="pt-20">{children}</main>
        <footer className="border-t border-border mt-20 py-8 text-center text-text-muted text-sm font-body">
          <div className="max-w-7xl mx-auto px-4">
            <p className="font-heading text-lg text-text mb-2">CineBook</p>
            <p>&copy; 2026 CineBook. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
