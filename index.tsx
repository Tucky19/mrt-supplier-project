import Head from 'next/head'
import Navbar from '@/components/Navbar'


export default function Home() {
  return (
    <>
      {/* SEO Meta Tags */}
      <Head>
        <title>MRT Supplier | Industrial Filters & Bearings Expert</title>
        <meta
          name="description"
          content="ผู้เชี่ยวชาญด้านกรองอุตสาหกรรม ลูกปืน และระบบลมคุณภาพสูง จาก Donaldson, MANN-FILTER และ NTN Bearing"
        />
        <meta property="og:title" content="MRT Supplier Co., Ltd." />
        <meta
          property="og:description"
          content="Experts in Industrial Filters, Bearings & Air Systems"
        />
        <meta property="og:image" content="/hero/hero-products.webp" />
        <meta property="og:type" content="website" />
      </Head>

      {/* Hero Section */}
      
      {/* ตัวอย่างส่วนอื่นที่จะเพิ่มต่อไปในอนาคต */}
      <section className="max-w-6xl mx-auto px-6 py-16 text-center text-gray-300">
        <h2 className="text-3xl font-bold text-white mb-6">
          Why Choose MRT Supplier
        </h2>
        <p className="max-w-3xl mx-auto text-lg leading-relaxed">
          MRT Supplier คือผู้จัดจำหน่ายอะไหล่อุตสาหกรรมที่ได้รับความไว้วางใจจากลูกค้าทั่วประเทศ
          เรานำเสนอสินค้าคุณภาพสูงจากแบรนด์ระดับโลก เช่น Donaldson, MANN-FILTER,
          NTN Bearing และ Fleetguard ครอบคลุมการใช้งานทั้งโรงงาน เครื่องจักร และยานพาหนะหนัก
        </p>
      </section>
    </>
  )
}
