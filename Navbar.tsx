import Link from "next/link";
import Image from "next/image";
import DarkModeToggle from "./DarkModeToggle";

export default function Navbar() {
  return (
    <header className="w-full border-b border-soft bg-elevated text-fg">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-4 gap-md">
        <div className="flex items-center gap-md">
          <Link href="/" className="flex items-center">
            <Image
              src="/mrt-logo-red.png"
              alt="MRT Supplier Co.,Ltd."
              width={140}
              height={40}
              className="bg-transparent"
              priority
            />
          </Link>
          <DarkModeToggle />
        </div>
        <nav className="flex items-center gap-md text-[14px] font-medium">
          <Link href="/" className="hover:text-accent transition-colors">หน้าแรก</Link>
          <Link href="/products" className="hover:text-accent transition-colors">สินค้า</Link>
          <Link href="/contact" className="hover:text-accent transition-colors">ติดต่อเรา</Link>
          <Link href="/#quote" className="text-white bg-accent rounded-md px-3 py-2 text-[13px] font-semibold hover:brightness-110 active:scale-[0.98] transition-all">
            ขอใบเสนอราคา
          </Link>
        </nav>
      </div>
    </header>
  );
}
