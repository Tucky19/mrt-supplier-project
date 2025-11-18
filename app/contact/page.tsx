// app/page.tsx
import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  return (
    <div className="bg-zinc-100 text-zinc-900">
      {/* 1) SPLIT HERO */}
      <section className="mx-auto max-w-6xl px-6 pt-10">
        <div className="grid gap-8 rounded-3xl bg-zinc-900 text-white shadow-xl md:grid-cols-2 overflow-hidden">
          {/* Left */}
          <div className="bg-gradient-to-br from-black via-zinc-900 to-red-800 px-8 py-10 md:px-10 md:py-14 flex flex-col justify-center">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight">
              Industrial Parts, Done Right
            </h1>
            <p className="mt-3 text-sm md:text-base text-white/80">
              ตลับลูกปืน · ฟิลเตอร์ · ชิ้นส่วนโรงงาน
            </p>
            <Link
              href="/contact#form"
              className="mt-7 inline-block rounded-md bg-red-500 px-6 py-3 text-xs md:text-sm font-bold tracking-wide text-white hover:bg-red-400"
            >
              Request Quote
            </Link>
          </div>

          {/* Right: product visuals */}
          <div className="bg-white px-6 py-10 md:px-8 md:py-14 flex items-center justify-center">
            <div className="relative h-64 w-full max-w-sm">
              {/* รูป Bearing */}
              <div className="absolute left-0 top-4 h-28 w-28 md:h-32 md:w-32">
                <Image
                  src="/images/hero-bearing.png"
                  alt="Bearing"
                  fill
                  className="object-contain drop-shadow-xl"
                />
              </div>
              {/* รูป Filter */}
              <div className="absolute right-2 top-16 h-28 w-28 md:h-32 md:w-32">
                <Image
                  src="/images/hero-filter.png"
                  alt="Filter"
                  fill
                  className="object-contain drop-shadow-xl"
                />
              </div>
              {/* รูป Housing */}
              <div className="absolute left-10 bottom-0 h-28 w-28 md:h-32 md:w-32">
                <Image
                  src="/images/hero-housing.png"
                  alt="Housing"
                  fill
                  className="object-contain drop-shadow-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2) QUICK STATS */}
      <section className="mx-auto max-w-6xl px-6 pt-6">
        <div className="rounded-2xl bg-black text-white px-6 py-4 flex flex-col gap-3 text-sm md:flex-row md:items-center md:justify-between">
          <div>
            <div className="text-lg font-bold">10+</div>
            <div className="text-xs text-white/70">Years of Experience</div>
          </div>
          <div>
            <div className="text-lg font-bold">1,000+</div>
            <div className="text-xs text-white/70">SKUs in Stock</div>
          </div>
          <div>
            <div className="text-lg font-bold">24–48 hrs</div>
            <div className="text-xs text-white/70">Nationwide Delivery</div>
          </div>
        </div>
      </section>

      {/* 3) PRODUCT GRID MODERN */}
      <section className="mx-auto max-w-6xl px-6 pt-12">
        <h2 className="text-xl md:text-2xl font-bold">
          Products <span className="text-red-600">/ หมวดสินค้า</span>
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {/* ตัวอย่าง 3 การ์ด */}
          <article className="group rounded-2xl bg-white p-5 shadow-md border border-zinc-200 transition-transform">
            <div className="relative h-32 w-full overflow-hidden rounded-xl bg-zinc-900">
              <Image
                src="/images/prod-bearing.png"
                alt="Bearings"
                fill
                className="object-contain grayscale group-hover:grayscale-0 group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <h3 className="mt-4 text-base font-semibold">Bearings</h3>
            <p className="mt-1 text-sm text-zinc-700">
              NTN, Koyo, IKO – Deep Groove, Spherical, Tapered, Pillow Block.
            </p>
          </article>

          <article className="group rounded-2xl bg-white p-5 shadow-md border border-zinc-200 transition-transform">
            <div className="relative h-32 w-full overflow-hidden rounded-xl bg-zinc-900">
              <Image
                src="/images/prod-filter.png"
                alt="Filters"
                fill
                className="object-contain grayscale group-hover:grayscale-0 group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <h3 className="mt-4 text-base font-semibold">Filters</h3>
            <p className="mt-1 text-sm text-zinc-700">
              Donaldson, MANN, Fleetguard – Air, Oil, Hydraulic, Water.
            </p>
          </article>

          <article className="group rounded-2xl bg-white p-5 shadow-md border border-zinc-200 transition-transform">
            <div className="relative h-32 w-full overflow-hidden rounded-xl bg-zinc-900">
              <Image
                src="/images/prod-spare.png"
                alt="Spare Parts"
                fill
                className="object-contain grayscale group-hover:grayscale-0 group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <h3 className="mt-4 text-base font-semibold">Spare Parts</h3>
            <p className="mt-1 text-sm text-zinc-700">
              Industrial spare parts & MRO components for various industries.
            </p>
          </article>
        </div>
      </section>

      {/* 4) BRAND CAROUSEL – โครง (ยังไม่ใส่ auto scroll) */}
      <section className="mx-auto max-w-6xl px-6 pt-12">
        <div className="rounded-2xl bg-black px-6 py-5 overflow-hidden">
          <h2 className="text-sm font-semibold text-white/70 mb-4">
            Brands We Supply
          </h2>
          <div className="flex gap-8 items-center text-white/60 text-xs">
            {/* โลโก้แทนด้วยตัวหนังสือ ก่อน */}
            <span className="hover:text-white hover:opacity-100 cursor-default">
              NTN
            </span>
            <span className="hover:text-white hover:opacity-100 cursor-default">
              Donaldson
            </span>
            <span className="hover:text-white hover:opacity-100 cursor-default">
              MANN
            </span>
            <span className="hover:text-white hover:opacity-100 cursor-default">
              IKO
            </span>
            <span className="hover:text-white hover:opacity-100 cursor-default">
              Fleetguard
            </span>
          </div>
        </div>
      </section>

      {/* 5) USE CASES / INDUSTRIES */}
      <section className="mx-auto max-w-6xl px-6 pt-12">
        <h2 className="text-xl md:text-2xl font-bold">
          Industries <span className="text-red-600">We Serve</span>
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {["Factory", "Construction", "Marine", "Maintenance"].map((label) => (
            <div
              key={label}
              className="rounded-2xl bg-white p-5 shadow-sm border border-zinc-200 text-center text-sm"
            >
              <div className="mb-3 text-3xl">🏭</div>
              <div className="font-semibold">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 6) CONTACT + FORM (แค่โครง ครึ่ง–ครึ่ง) */}
      <section className="mx-auto max-w-6xl px-6 pt-12 pb-16" id="contact">
        <div className="grid gap-8 md:grid-cols-2">
          {/* LEFT: form */}
          <div
            id="form"
            className="rounded-2xl bg-white p-6 shadow-sm border border-zinc-200 text-sm"
          >
            <h2 className="text-lg font-bold mb-3">
              Request a Quote / ขอใบเสนอราคา
            </h2>
            {/* form fields placeholder */}
            {/* ...เหมือนหน้า contact ที่มีอยู่ของ Tony ตอนนี้... */}
          </div>

          {/* RIGHT: company info + QR */}
          <div className="rounded-2xl bg-zinc-900 text-white p-6 shadow-sm text-sm">
            <h2 className="text-lg font-bold mb-3">Contact / ข้อมูลติดต่อ</h2>
            <p className="mb-2">
              โทรศัพท์:{" "}
              <a href="tel:+66-XXX-XXX-XXX" className="font-semibold text-red-400">
                +66-XXX-XXX-XXX
              </a>
            </p>
            <p className="mb-2">
              อีเมล:{" "}
              <a
                href="mailto:sales@mrtsupplier.com"
                className="font-semibold text-red-400"
              >
                sales@mrtsupplier.com
              </a>
            </p>
            <p className="mb-4 text-white/80">
              เวลาทำการ: จันทร์–เสาร์ 8:30–17:30 น.
            </p>
            <div className="mt-4">
              <p className="text-xs text-white/70 mb-2">QR Line</p>
              <div className="h-28 w-28 bg-white rounded-md" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
