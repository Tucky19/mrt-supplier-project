export default function ProductsPage() {
  return (
    <main className="bg-bg text-fg section-padding max-w-6xl mx-auto">
      <h1 className="font-heading text-heading font-semibold text-2xl leading-tight">
        สินค้าที่เราจัดจำหน่าย
      </h1>

      <p className="text-sm text-dim leading-relaxed max-w-2xl mt-3">
        เราคัดเฉพาะอะไหล่โรงงาน / ฟลีทงานหนัก / เครื่องจักรอุตสาหกรรม
        เพื่อความทนทาน ความปลอดภัย และลด Downtime
        หากคุณไม่แน่ใจรุ่น ให้ส่งรูปหรือเลขอะไหล่ให้เราตรวจสอบได้เลย
      </p>

      <div className="grid gap-md md:grid-cols-3 mt-8">
        <div className="rounded-xl border border-card bg-card/60 shadow-card p-4">
          <div className="font-heading text-heading text-lg font-semibold leading-tight">
            ตลับลูกปืน
          </div>
          <div className="text-[13px] text-dim leading-relaxed mt-2">
            NTN / NSK / SKF<br />
            สำหรับรอบสูง งานไลน์ผลิต และงานโหลดหนัก
          </div>
        </div>

        <div className="rounded-xl border border-card bg-card/60 shadow-card p-4">
          <div className="font-heading text-heading text-lg font-semibold leading-tight">
            ไส้กรอง
          </div>
          <div className="text-[13px] text-dim leading-relaxed mt-2">
            Donaldson / MANN-FILTER / Fleetguard<br />
            ไส้กรองอากาศ น้ำมัน ไลน์ไฮดรอลิก
          </div>
        </div>

        <div className="rounded-xl border border-card bg-card/60 shadow-card p-4">
          <div className="font-heading text-heading text-lg font-semibold leading-tight">
            อะไหล่บริการบำรุงรักษา
          </div>
          <div className="text-[13px] text-dim leading-relaxed mt-2">
            ซีล โอริง ปะเก็น ท่ออุตสาหกรรม<br />
            สำหรับ Preventive Maintenance
          </div>
        </div>
      </div>

      <div className="mt-10 text-[13px] text-dim leading-relaxed">
        ไม่เจอรายการที่ต้องการ?<br />
        ส่งคำถามให้ฝ่ายขายตรวจสอบสต็อกได้ผ่านปุ่ม “ขอใบเสนอราคา” ที่มุมขวาบน
      </div>
    </main>
  );
}
