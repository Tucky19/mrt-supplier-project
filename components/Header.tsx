export default function Header() {
  return (
    <header className="flex items-center justify-between px-8 py-4 bg-neutral-900 text-white">
      <h1 className="text-lg font-semibold text-red-500">MRT Supplier</h1>
      <nav className="flex gap-6 text-sm text-neutral-300">
        <a href="/">หน้าแรก</a>
        <a href="/products">สินค้า</a>
        <a href="/contact">ติดต่อเรา</a>
      </nav>
    </header>
  );
}
