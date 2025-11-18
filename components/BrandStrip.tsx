import Image from "next/image";

const brands = [
  { src: "/brands/donaldson.png", alt: "Donaldson" },
  { src: "/brands/mann.png", alt: "MANN-FILTER" },
  { src: "/brands/ntn.png", alt: "NTN" },
  { src: "/brands/fleetguard.png", alt: "Fleetguard" },
];

export default function BrandStrip() {
  return (
    <section className="py-8 bg-white/5 border-y border-white/10">
      <div className="container-max grid grid-cols-2 sm:grid-cols-4 gap-6 items-center">
        {brands.map((b) => (
          <div key={b.alt} className="flex items-center justify-center">
            <Image
              src={b.src}
              alt={b.alt}
              width={160}
              height={80}
              className="w-[160px] h-auto opacity-90 grayscale hover:grayscale-0 transition"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
