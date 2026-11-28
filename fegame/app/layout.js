import Link from "next/link";
import { Barlow, Barlow_Condensed } from "next/font/google";
import "./globals.css";

const barlow = Barlow({ subsets: ["vietnamese", "latin"], weight: ["400", "600"], variable: "--font-barlow" });
const barlowCond = Barlow_Condensed({ subsets: ["vietnamese", "latin"], weight: ["400", "600"], variable: "--font-barlow-condensed" });

export const metadata = {
  title: "MẸO Sương Lĩnh – Game nhập vai",
  description: "MẸO Sương Lĩnh là game nhập vai: chọn Warrior, Mage hoặc Archer và nâng nhân vật từ cấp 1 lên cấp 100.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi" className={`${barlow.variable} ${barlowCond.variable}`}>
      <body>
        <header className="header">
          <div className="wrap">
            <Link href="/" className="brand">MẸO Sương Lĩnh</Link>
            <nav className="nav">
              <Link href="/#lop">Ba lớp</Link>
              <Link href="/dang-nhap">Đăng nhập</Link>
              <Link href="/tai-khoan">Tài khoản</Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="footer">
          <div className="wrap">
            <strong>MẸO Sương Lĩnh</strong>
            <span><Link href="/dang-nhap">Đăng nhập</Link> · <Link href="/tai-khoan">Tài khoản</Link></span>
            <small><Link href="/nguon-anh">Nguồn ảnh</Link></small>
          </div>
        </footer>
      </body>
    </html>
  );
}
