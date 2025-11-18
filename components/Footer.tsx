export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-neutral-400 text-center text-sm py-8">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
        <div>
          <div className="font-semibold text-white">MRT Supplier Co., Ltd.</div>
          <p className="text-neutral-400 mt-2">
            ผู้เชี่ยวชาญด้านอะไหล่อุตสาหกรรม • แบริ่ง • กรองอากาศ • ระบบลม
          </p>
        </div>
        <div>
          <div className="font-semibold text-white">Contact</div>
          <p className="mt-2">Tel: 081-555-1323</p>
          <p>Line: MRT Supplier</p>
          <p>Email: sale@mrtsupplier.com</p>
        </div>
        <div>
          <div className="font-semibold text-white">Quick Links</div>
          <ul className="mt-2 space-y-1">
            <li><a className="hover:text-white" href="/products">Products</a></li>
            <li><a className="hover:text-white" href="/contact">Contact</a></li>
            <li><a className="hover:text-white" href="/quote">Request a Quote</a></li>
          </ul>
        </div>
      </div>
      <div className="mt-6">© 2025 MRT Supplier Co., Ltd. All rights reserved.</div>
    </footer>
  );
}
