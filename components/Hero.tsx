"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

const BG_IMAGES = [
  "/images/bearing.jpg",
  "/images/filter.jpg",
  "/images/compressor.jpg",
];

export default function Hero() {
  const [idx, setIdx] = useState(0);

  // หมุนภาพทุก 6 วินาทีแบบ crossfade
  useEffect(() => {
    const t = setInterval(() => {
      setIdx((i) => (i + 1) % BG_IMAGES.length);
    }, 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative isolate flex min-h-[calc(100vh-220px)] items-center justify-center overflow-hidden bg-black">
      {/* ภาพพื้นหลังทั้งหมด ซ้อนทับกันแล้วเฟด */}
      {BG_IMAGES.map((src, i) => (
        <div
          key={src}
          className={`absolute inset-0 transition-opacity duration-700 ease-out ${
            i === idx ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={i !== idx}
        >
          <Image
            src={src}
            alt=""
            fill
            priority={i === 0}
            sizes="100vw"
            className="object-cover"
          />
          {/* เบลอ/ลดรายละเอียดด้านหลัง */}
          <div className="absolute inset-0 backdrop-blur-[1px]"></div>
          {/* ม่านไล่โทนแดง-ดำให้ตัวหนังสืออ่านง่าย */}
          <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/85 via-black/70 to-black/90" />
          {/* Glow สีแดงกลางจอแบบอุตสาหกรรม */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_40%_at_50%_35%,rgba(255,0,0,.18),transparent_70%)]" />
        </div>
      ))}

      {/* คอนเทนต์ด้านหน้า */}
      <div className="relative z-10 text-center px-4">
        <Image
          src="/logo-mrt-red.svg" // มีไฟล์นี้ใน /public แล้ว
          alt="MRT Supplier"
          width={420}
          height={180}
          priority
          className="mx-auto h-auto w-64 sm:w-80 md:w-[420px] drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)]"
        />

        <p className="mt-6 text-neutral-200">
          Industrial Filters • Bearings • Air Systems
        </p>

        <div className="mt-8 flex justify-center gap-3">
          <a
            href="/products"
            className="rounded-2xl bg-red-600 px-5 py-3 font-medium text-white hover:bg-red-500"
          >
            Products
          </a>
          <a
            href="/quote"
            className="rounded-2xl px-5 py-3 ring-1 ring-neutral-700/80 text-neutral-100 hover:bg-neutral-800/60"
          >
            Request a Quote
          </a>
        </div>
      </div>
    </section>
  );
}

