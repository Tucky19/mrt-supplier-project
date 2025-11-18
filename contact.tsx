export default function ContactPage() {
  return (
    <main className="bg-bg text-fg section-padding max-w-6xl mx-auto">
      <h1 className="font-heading text-heading font-semibold text-2xl leading-tight">
        ติดต่อเรา
      </h1>

      <p className="text-sm text-dim leading-relaxed mt-3 max-w-xl">
        ฝ่ายขายอะไหล่อุตสาหกรรม / ฟลีทรถบรรทุก / เครื่องจักรงานหนัก
        ปรึกษาได้ทั้งเรื่องสเปคและความเร่งด่วน
      </p>

      <div className="grid gap-md md:grid-cols-2 mt-8">
        <div className="rounded-xl border border-card bg-card/60 shadow-card p-4 text-sm leading-relaxed">
          <div className="font-heading text-heading font-semibold text-lg leading-tight">
            ช่องทางติดต่อ
          </div>
          <div className="mt-3 space-y-2 text-dim">
            <div>โทร: 08x-xxx-xxxx</div>
            <div>LINE: @MRTSUPPLIER</div>
            <div>อีเมล: sales@mrtsupplier.com</div>
          </div>
        </div>

        <div className="rounded-xl border border-card bg-card/60 shadow-card p-4 text-sm leading-relaxed">
          <div className="font-heading text-heading font-semibold text-lg leading-tight">
            เวลาทำการ
          </div>
          <div className="mt-3 space-y-2 text-dim">
            <div>จันทร์ - เสาร์</div>
            <div>08:30 - 17:30</div>
            <div>(รองรับงานด่วน/หยุดไลน์ผลิต ตามตกลง)</div>
          </div>
        </div>
      </div>

      <div className="mt-10 text-[12px] text-dim leading-relaxed max-w-xl">
        MRT Supplier Co., Ltd.<br />
        จัดจำหน่ายอะไหล่อุตสาหกรรม ส่งทั่วประเทศ<br />
        ออกใบกำกับภาษีถูกต้อง
      </div>
    </main>
  );
}
