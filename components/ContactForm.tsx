import { useState } from "react";

export default function ContactForm() {
  const [company, setCompany] = useState("");
  const [contact, setContact] = useState("");
  const [items, setItems] = useState("");
  const [status, setStatus] = useState<null | "ok" | "error">(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!company.trim() || !contact.trim() || !items.trim()) {
      setStatus("error");
      return;
    }

    setStatus("ok");
    setCompany("");
    setContact("");
    setItems("");
  }

  return (
    <div className="panel text-fg">
      <div className="mb-4">
        <div className="text-accent text-[13px] font-semibold uppercase tracking-wide">
          ขอใบเสนอราคา
        </div>
        <div className="font-heading text-heading font-semibold text-xl leading-[1.2] mt-1">
          ส่งรายการอะไหล่ให้เราเช็คสต็อก
        </div>
        <div className="text-[12px] text-dim mt-1 leading-relaxed">
          ระบุช่องทางติดต่อเพื่อให้ฝ่ายขายตอบกลับ (LINE / โทรกลับ)
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-4 text-left text-sm">
        <div className="grid gap-2">
          <label className="text-[13px] text-heading font-medium">
            ชื่อบริษัท / ผู้ติดต่อ
          </label>
          <input
            className="w-full bg-bg border border-card rounded-lg px-3 py-2 text-[14px] text-fg outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition"
            placeholder="เช่น ACME จำกัด / คุณเอก ฝ่ายจัดซื้อ"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </div>

        <div className="grid gap-2">
          <label className="text-[13px] text-heading font-medium">
            ช่องทางติดต่อกลับ
          </label>
          <input
            className="w-full bg-bg border border-card rounded-lg px-3 py-2 text-[14px] text-fg outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition"
            placeholder="081-xxx-xxxx / @LINE"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
          />
        </div>

        <div className="grid gap-2">
          <label className="text-[13px] text-heading font-medium">
            รายการที่ต้องการสอบถาม{" "}
            <span className="text-dim">(ระบุเบอร์อะไหล่ถ้ามี)</span>
          </label>
          <textarea
            className="w-full bg-bg border border-card rounded-lg px-3 py-2 text-[14px] text-fg min-h-[90px] resize-none outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition"
            placeholder={`เช่น ตลับลูกปืน NTN 6203, Donaldson P55-1234,\nFleetguard LFxxxx...`}
            value={items}
            onChange={(e) => setItems(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-accent text-white font-semibold text-[15px] py-3 hover:brightness-110 active:scale-[0.99] transition-all"
        >
          ส่งคำถามถึงฝ่ายขาย
        </button>

        {status === "ok" && (
          <div className="text-[12px] text-green-600 text-center leading-relaxed">
            ✅ รับคำขอเรียบร้อยแล้ว
            <br />
            ฝ่ายขายจะติดต่อกลับโดยเร็ว
          </div>
        )}

        {status === "error" && (
          <div className="text-[12px] text-red-600 text-center leading-relaxed">
            กรุณากรอกข้อมูลให้ครบก่อนครับ
          </div>
        )}

        <div className="text-[11px] text-center text-dim leading-relaxed pt-2 border-t border-soft">
          *ฟอร์มนี้เป็นเวอร์ชันทดลองหน้าบ้าน
          (ยังไม่เชื่อมต่ออีเมล)
        </div>
      </form>
    </div>
  );
}
