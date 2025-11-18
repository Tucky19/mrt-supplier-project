// app/products/page.tsx

export default function ProductsPage() {
  return (
    <div className="bg-zinc-100 min-h-screen">
      <section className="mx-auto max-w-6xl px-6 pt-10 pb-6">
        <h1 className="text-3xl md:text-4xl font-extrabold text-zinc-900">
          สินค้า / Products
        </h1>
        <p className="mt-3 text-sm md:text-base text-zinc-700 max-w-2xl">
          เลือกตลับลูกปืน ฟิลเตอร์ และอะไหล่อุตสาหกรรมจากหลากหลายแบรนด์
          หากไม่แน่ใจสามารถส่งรุ่นหรือรูปถ่ายให้ทีมงานช่วยตรวจสอบได้.
        </p>
      </section>

      {/* Filter bar (UI อย่างเดียว) */}
      <section className="mx-auto max-w-6xl px-6 pb-6">
        <div className="rounded-2xl bg-white p-4 shadow-sm border border-zinc-200 text-xs md:text-sm">
          <div className="grid gap-3 md:grid-cols-4">
            <div>
              <label className="block text-zinc-600">
                หมวดสินค้า / Category
              </label>
              <select className="mt-1 w-full rounded-md border border-zinc-300 bg-zinc-50 px-3 py-2 text-xs outline-none">
                <option>All</option>
                <option>Bearings</option>
                <option>Filters</option>
                <option>Industrial Spare Parts</option>
              </select>
            </div>
            <div>
              <label className="block text-zinc-600">แบรนด์ / Brand</label>
              <select className="mt-1 w-full rounded-md border border-zinc-300 bg-zinc-50 px-3 py-2 text-xs outline-none">
                <option>All</option>
                <option>NTN</option>
                <option>Donaldson</option>
                <option>MANN</option>
                <option>IKO</option>
                <option>Fleetguard</option>
              </select>
            </div>
            <div>
              <label className="block text-zinc-600">
                รุ่นสินค้า / Model no.
              </label>
              <input
                className="mt-1 w-full rounded-md border border-zinc-300 bg-zinc-50 px-3 py-2 text-xs outline-none"
                placeholder="เช่น 6204, HF3555, ฯลฯ"
              />
            </div>
            <div className="flex items-end">
              <button className="w-full rounded-md bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-500">
                ค้นหา / Search
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Product cards */}
      <section className="mx-auto max-w-6xl px-6 pb-14">
        <h2 className="text-lg font-bold text-zinc-900">
          ตัวอย่างสินค้า{" "}
          <span className="text-red-600">/ Sample Products</span>
        </h2>

        <div className="mt-4 grid gap-5 md:grid-cols-3">
          {/* Card 1 */}
          <article className="flex flex-col rounded-2xl bg-white p-4 shadow-sm border border-zinc-200 text-sm">
            <div className="rounded-lg bg-zinc-100 px-3 py-6 text-center text-xs text-zinc-500">
              Product Image
            </div>
            <h3 className="mt-3 text-base font-semibold text-zinc-900">
              NTN Deep Groove Ball Bearing 6204
            </h3>
            <p className="mt-1 text-xs text-zinc-700">
              Brand: NTN · Category: Bearing
              <br />
              ID 20 mm · OD 47 mm · Width 14 mm
            </p>
            <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-zinc-700">
              <span className="rounded-full bg-zinc-100 px-2 py-1">
                High-speed
              </span>
              <span className="rounded-full bg-zinc-100 px-2 py-1">
                Electric motor
              </span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <a
                href="/contact"
                className="rounded-full bg-red-600 px-3 py-1 font-semibold text-white hover:bg-red-500"
              >
                ขอราคา / Request price
              </a>
              <button className="rounded-full border border-zinc-300 px-3 py-1">
                รายละเอียด / Details
              </button>
            </div>
          </article>

          {/* Card 2 */}
          <article className="flex flex-col rounded-2xl bg-white p-4 shadow-sm border border-zinc-200 text-sm">
            <div className="rounded-lg bg-zinc-100 px-3 py-6 text-center text-xs text-zinc-500">
              Product Image
            </div>
            <h3 className="mt-3 text-base font-semibold text-zinc-900">
              Donaldson Hydraulic Filter
            </h3>
            <p className="mt-1 text-xs text-zinc-700">
              Brand: Donaldson · Category: Filter
              <br />
              Micron rating · Flow rate (sample data)
            </p>
            <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-zinc-700">
              <span className="rounded-full bg-zinc-100 px-2 py-1">
                Hydraulic system
              </span>
              <span className="rounded-full bg-zinc-100 px-2 py-1">
                OEM quality
              </span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <a
                href="/contact"
                className="rounded-full bg-red-600 px-3 py-1 font-semibold text-white hover:bg-red-500"
              >
                ขอราคา / Request price
              </a>
              <button className="rounded-full border border-zinc-300 px-3 py-1">
                รายละเอียด / Details
              </button>
            </div>
          </article>

          {/* Card 3 */}
          <article className="flex flex-col rounded-2xl bg-white p-4 shadow-sm border border-zinc-200 text-sm">
            <div className="rounded-lg bg-zinc-100 px-3 py-6 text-center text-xs text-zinc-500">
              Product Image
            </div>
            <h3 className="mt-3 text-base font-semibold text-zinc-900">
              Pillow Block Bearing Unit
            </h3>
            <p className="mt-1 text-xs text-zinc-700">
              Brand: NTN / Koyo
              <br />
              For conveyors and general machinery
            </p>
            <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-zinc-700">
              <span className="rounded-full bg-zinc-100 px-2 py-1">
                Easy installation
              </span>
              <span className="rounded-full bg-zinc-100 px-2 py-1">
                Heavy duty
              </span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <a
                href="/contact"
                className="rounded-full bg-red-600 px-3 py-1 font-semibold text-white hover:bg-red-500"
              >
                ขอราคา / Request price
              </a>
              <button className="rounded-full border border-zinc-300 px-3 py-1">
                รายละเอียด / Details
              </button>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
